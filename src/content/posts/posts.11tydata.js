module.exports = {
  layout: "layouts/post.njk",
  tags: ["posts"],

  permalink: (data) => {
    // Don’t generate output for the folder index (it has its own permalink)
    if (data.page.fileSlug === "index") return false;

    // If you create posts as /hello-world/index.md, keep that clean:
    // /posts/hello-world/
    const slug = data.page.fileSlug; // "my-first-post" OR "index" depending on structure
    const folder = data.page.filePathStem.split("/").slice(-2, -1)[0]; // handles folder posts

    // If it’s a folder post (posts/hello-world/index.md), fileSlug is "index"
    // In that case, use folder name.
    const effectiveSlug = slug === "index" ? folder : slug;

    return `/posts/${effectiveSlug}/index.html`;
  }
};
