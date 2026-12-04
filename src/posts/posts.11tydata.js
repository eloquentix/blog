// Scheduled publishing: a post dated in the future is not built (no page, no
// index/feed/sitemap entry). The deploy workflow rebuilds daily, so the post
// appears on its date. Past/today-dated posts use the default permalink.
module.exports = {
  eleventyComputed: {
    permalink: (data) => {
      if (data.page && data.page.date && data.page.date.getTime() > Date.now()) {
        return false;
      }
      return data.permalink;
    },
  },
};
