const syntaxHighlight = require("@11ty/eleventy-plugin-syntaxhighlight");


const config = {
  dir: {
    input: "src",
    output: "output",
  },
  markdownTemplateEngine: "njk",
  dataTemplateEngine: "njk",
  htmlTemplateEngine: "njk",
}

module.exports = function(eleventyConfig) {
  // passthrough copy
  eleventyConfig.addPassthroughCopy({ 'src/static': "/" });
  eleventyConfig.addPassthroughCopy('src/assets');
  eleventyConfig.addPlugin(syntaxHighlight, {
    templateFormats: ["md", "njk"], // Enable syntax highlighting in Markdown and Nunjucks
    alwaysWrapLineHighlights: true, // Ensure lines are wrapped properly
});

  return config;
};
