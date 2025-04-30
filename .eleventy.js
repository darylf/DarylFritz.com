const fs = require("fs");
const { DateTime } = require("luxon");
const path = require("path");
const pluginSitemap = require("@quasibit/eleventy-plugin-sitemap");

const isDev = process.env.ELEVENTY_ENV !== "production";

module.exports = function (eleventyConfig) {
  eleventyConfig.addPlugin(pluginSitemap, {
    sitemap: {
      hostname: "https://darylfritz.com",
    },
  });

  eleventyConfig.addFilter("getAllTags", (collections) => {
    const tagSet = new Set();
    for (const item of collections.all) {
      if ("tags" in item.data) {
        const tags = Array.isArray(item.data.tags) ? item.data.tags : [item.data.tags];
        tags.forEach(tag => {
          if (!["all", "post"].includes(tag)) tagSet.add(tag);
        });
      }
    }
    return [...tagSet].sort();
  });

  
  eleventyConfig.addShortcode("include_svg", function (filename) {
    const filePath = path.join(__dirname, "src/assets/images", filename);
    if (fs.existsSync(filePath)) {
      return fs.readFileSync(filePath, "utf8");
    }
    console.warn(`⚠️ SVG not found: ${filename}`);
    return "";
  });

  eleventyConfig.setDataDeepMerge(true);
  eleventyConfig.addPassthroughCopy({ "src/public": "/" });
  eleventyConfig.addPassthroughCopy("src/assets");

  eleventyConfig.addFilter("date", (dateObj, format = "yyyy-MM-dd") => {
    return DateTime.fromJSDate(dateObj).toFormat(format);
  });
  
  // Add Syntax Highlighting
  eleventyConfig.addPlugin(require("@11ty/eleventy-plugin-syntaxhighlight"), {
    templateFormats: ["md", "njk"],
    alwaysWrapLineHighlights: true,
  });

  eleventyConfig.addCollection("post", function (collectionApi) {
    return collectionApi.getFilteredByGlob("./src/posts/**/*.md").map(item => {
      const isDraft = item.inputPath.includes("/_drafts/");
      item.data.draft = isDraft;
      return item;
    }).filter(item => {
      const isProd = process.env.ELEVENTY_ENV === "production";
      return isProd ? !item.data.draft : true;
    });
  });
  

  return {
    dir: {
      input: "src",
      includes: "_includes",
      data: "_data",
      output: "_site"
    },
    markdownTemplateEngine: "njk",
    dataTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
};
