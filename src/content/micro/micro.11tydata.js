module.exports = {
  layout: "layouts/micro.njk",
  tags: ["micro"],

  permalink: (data) => {
    if (data.page.fileSlug === "index") return false;
    return `/micro/${data.page.fileSlug}/index.html`;
  },

  eleventyComputed: {
    hideMetaDate: () => true
  }
};
