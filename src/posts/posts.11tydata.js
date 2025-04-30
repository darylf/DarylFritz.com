const slugify = require("slugify");

function safeSlug(data) {
  const fallback = data.page && data.page.fileSlug ? data.page.fileSlug : "untitled";
  return slugify(data.title || fallback, { lower: true, strict: true });
}

module.exports = {
  layout: "layouts/post.njk",
  permalink: (data) => `/posts/${safeSlug(data)}/`,
  eleventyComputed: {
    og_title: (data) => data.title,
    og_description: (data) => data.description,
    og_image: (data) => `/assets/images/${data.hero_image || "default-thumbnail.jpg"}`,
    og_url: (data) => `https://darylfritz.com/blog/${safeSlug(data)}/`,
    twitter_title: (data) => data.title,
    twitter_description: (data) => data.description,
    twitter_image: (data) => `/assets/images/${data.hero_image || "default-thumbnail.jpg"}`,
  }
};
