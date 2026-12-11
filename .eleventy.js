const { DateTime } = require("luxon");
const markdownIt = require("markdown-it");

function parseDate(value) {
  if (!value) return null;

  if (value === "now") {
    return DateTime.now();
  }

  if (value instanceof Date) {
    return DateTime.fromJSDate(value, { zone: "utc" });
  }

  return DateTime.fromISO(value, { zone: "utc" });
}

module.exports = function (eleventyConfig) {
  // Static assets
  eleventyConfig.addPassthroughCopy({
    "src/assets": "assets"
  });

  eleventyConfig.addPassthroughCopy("src/humans.txt");

  // Markdown
  eleventyConfig.setLibrary("md", markdownIt({
    html: true,
    breaks: false,
    linkify: true
  }));

  // Date filters
  eleventyConfig.addFilter("readableDate", (value) => {
    const date = parseDate(value);
    return date?.isValid ? date.toFormat("LLL d, yyyy") : "";
  });

  eleventyConfig.addFilter("htmlDateString", (value) => {
    const date = parseDate(value);
    return date?.isValid ? date.toISODate() : "";
  });

  // Development
  eleventyConfig.addWatchTarget("src/assets/css/");

  // Eleventy configuration
  return {
    dir: {
      input: "src",
      includes: "_includes",
      data: "_data",
      output: "_site"
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: false,
    dataTemplateEngine: "njk",
    templateFormats: ["md", "njk", "html"]
  };
};
