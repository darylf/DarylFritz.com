const fs = require("fs");
const path = require("path");
const { DateTime } = require("luxon");

const pluginSitemap = require("@quasibit/eleventy-plugin-sitemap");
const pluginSyntaxHighlight = require("@11ty/eleventy-plugin-syntaxhighlight");

const SYSTEM_TAGS = new Set(["all", "nav", "post", "posts", "micro"]);

const SVG_DIR = path.join(__dirname, "src/assets/images");
const svgCache = new Map(); // resolvedPath -> file contents

function safeReadSvg(relativePath) {
  const resolved = path.resolve(SVG_DIR, relativePath);
  if (!resolved.startsWith(SVG_DIR + path.sep)) return null;
  if (svgCache.has(resolved)) return svgCache.get(resolved);
  if (!fs.existsSync(resolved)) return null;
  const data = fs.readFileSync(resolved, "utf8");
  svgCache.set(resolved, data);
  return data;
}

function setSvgAttributes(svg, attrs = {}) {
  const openTagMatch = svg.match(/<svg\b([^>]*)>/i);
  if (!openTagMatch) return svg;

  const fullOpenTag = openTagMatch[0];
  const existingAttrStr = openTagMatch[1] || "";

  const tokens = [];
  const attrRe =
    /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;

  let m;
  while ((m = attrRe.exec(existingAttrStr))) {
    const rawName = m[1];
    const key = rawName.toLowerCase();
    const val = m[2] ?? m[3] ?? m[4] ?? null;

    const existing = tokens.find((t) => t.key === key);
    if (existing) {
      existing.value = val;
      existing.rawName = rawName;
    } else {
      tokens.push({ key, rawName, value: val });
    }
  }

  for (const [k, v] of Object.entries(attrs)) {
    const key = String(k).toLowerCase();
    const val = String(v);

    const existing = tokens.find((t) => t.key === key);
    if (existing) {
      existing.value = val;
      existing.rawName = key;
    } else {
      tokens.push({ key, rawName: key, value: val });
    }
  }

  const rebuilt =
    tokens.length === 0
      ? ""
      : " " +
        tokens
          .map(({ rawName, value }) =>
            value == null ? rawName : `${rawName}="${value}"`
          )
          .join(" ");

  const newOpenTag = `<svg${rebuilt}>`;
  return svg.replace(fullOpenTag, newOpenTag);
}

function slugify(str = "") {
  return String(str)
    .toLowerCase()
    .trim()
    .replace(/['"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function normalizeTags(tags) {
  if (!tags) return [];
  const arr = Array.isArray(tags) ? tags : [tags];
  return arr.filter((t) => t && !SYSTEM_TAGS.has(t));
}

function readingTimeMinutes(content = "") {
  const words = String(content).trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

function sharedTagsScore(aTags, bTags) {
  const a = new Set(normalizeTags(aTags));
  const b = new Set(normalizeTags(bTags));
  let score = 0;
  for (const t of a) if (b.has(t)) score++;
  return score;
}

module.exports = function (eleventyConfig) {
  eleventyConfig.setDataDeepMerge(true);

  eleventyConfig.ignores.add("src/static/**");
  eleventyConfig.addPassthroughCopy({ "src/static": "." });
  eleventyConfig.addPassthroughCopy("src/assets");

  eleventyConfig.addPlugin(pluginSitemap, {
    sitemap: { hostname: "https://darylfritz.com" },
  });

  eleventyConfig.addPlugin(pluginSyntaxHighlight, {
    templateFormats: ["md", "njk"],
    alwaysWrapLineHighlights: true,
  });

  eleventyConfig.addFilter("slug", slugify);

  eleventyConfig.addFilter("date", (dateObj, format = "yyyy-MM-dd") => {
    return DateTime.fromJSDate(dateObj, { zone: "America/Toronto" }).toFormat(
      format
    );
  });

  eleventyConfig.addFilter("toISO", (d) => (d instanceof Date ? d.toISOString() : ""));

  eleventyConfig.addFilter("readingTime", (content) => readingTimeMinutes(content));

  eleventyConfig.addFilter("getAllTags", (collections) => {
    const tagSet = new Set();
    for (const item of collections.all) {
      normalizeTags(item.data?.tags).forEach((t) => tagSet.add(t));
    }
    return [...tagSet].sort((a, b) => a.localeCompare(b));
  });

  eleventyConfig.addShortcode("include_svg", function (filename, extraAttrs = {}) {
    const svg = safeReadSvg(filename);
    if (!svg) {
      console.warn(`⚠️ SVG not found or path invalid: ${filename}`);
      return "";
    }

    const hasLabel =
      Object.prototype.hasOwnProperty.call(extraAttrs, "aria-label") ||
      Object.prototype.hasOwnProperty.call(extraAttrs, "aria-labelledby");

    const defaults = hasLabel
      ? { focusable: "false", role: "img" }
      : { focusable: "false", "aria-hidden": "true" };

    return setSvgAttributes(svg, { ...defaults, ...extraAttrs });
  });

  eleventyConfig.addCollection("posts", (collectionApi) =>
    collectionApi
      .getFilteredByGlob("./src/content/posts/**/*.{md,njk}")
      .filter((i) => !i.data.draft)
      .filter((i) => i.fileSlug !== "index")
      .sort((a, b) => (b.date || 0) - (a.date || 0))
  );

  eleventyConfig.addCollection("micro", (collectionApi) =>
    collectionApi
      .getFilteredByGlob("./src/content/micro/**/*.{md,njk}")
      .filter((i) => !i.data.draft)
      .filter((i) => i.fileSlug !== "index")
      .sort((a, b) => (b.date || 0) - (a.date || 0))
  );

  eleventyConfig.addCollection("tagList", (collectionApi) => {
    const tags = new Set();

    const items = [
      ...collectionApi.getFilteredByGlob("./src/content/posts/**/*.{md,njk}"),
      ...collectionApi.getFilteredByGlob("./src/content/micro/**/*.{md,njk}"),
    ];

    for (const item of items) {
      normalizeTags(item.data?.tags).forEach((t) => tags.add(t));
    }

    return [...tags].sort((a, b) => a.localeCompare(b));
  });

  eleventyConfig.addGlobalData("getSimilarItems", () => {
    return function getSimilarItems(page, allItems, limit = 5) {
      const currentUrl = page.url;
      const currentTags = normalizeTags(page.data?.tags);
      if (!currentTags.length) return [];

      const currentSet = new Set(currentTags);

      const candidates = allItems.filter((i) => {
        if (i.url === currentUrl) return false;
        const tags = normalizeTags(i.data?.tags);
        return tags.some((t) => currentSet.has(t));
      });

      const scored = candidates
        .map((i) => ({ item: i, score: sharedTagsScore(currentTags, i.data?.tags) }))
        .filter((x) => x.score > 0);

      scored.sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        return (b.item.date || 0) - (a.item.date || 0);
      });

      return scored.slice(0, limit).map((x) => x.item);
    };
  });

  return {
    dir: {
      input: "src",
      includes: "_includes",
      data: "_data",
      output: "_site",
    },
    markdownTemplateEngine: "njk",
    dataTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
};
