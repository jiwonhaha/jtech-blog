# Minimal Mistakes remote theme starter

Click [**Use this template**](https://github.com/mmistakes/mm-github-pages-starter/generate) button above for the quickest method of getting started with the [Minimal Mistakes Jekyll theme](https://github.com/mmistakes/minimal-mistakes).

Contains basic configuration to get you a site with:

- Sample posts.
- Sample top navigation.
- Sample author sidebar with social links.
- Sample footer links.
- Paginated home page.
- Archive pages for posts grouped by year, category, and tag.
- Sample about page.
- Sample 404 page.
- Site wide search.

Replace sample content with your own and [configure as necessary](https://mmistakes.github.io/minimal-mistakes/docs/configuration/).

## Blog analytics

Production posts send `article_read` to the existing GA4 tag once a reader has reached 75% of the article body and spent 60 cumulative seconds with the tab visible. The reader can meet the conditions in either order. To check the event, open a published post with Google Tag Assistant connected, meet both conditions, and look for `article_read` in GA4 DebugView.

| Question | GA4 report or setting |
| --- | --- |
| Which sources bring readers to each post? | Open **Landing page**, add **Session source / medium** as a secondary dimension, and compare **Sessions** and **Average engagement time per session**. |
| Which code and paper links do readers follow? | Under **Admin → Data streams**, open the blog's web stream and enable **Outbound clicks** in **Enhanced measurement**. In a free-form exploration, use **Page path and screen class** and **Link URL** as rows, **Total users** as the value, and filter **Event name** to exactly `click`. |
| Which Google searches lead to the blog? | In **Admin → Product links → Search Console links**, link the blog's verified Search Console property and its web stream. Publish the **Search Console** collection in the Reports library to see query and landing-page reports. |
| Where do readers go after a post? | In **Explore → Path exploration**, use **Page title and screen name** for the starting point, select the post, and use the same dimension for the next step. |

---

## Troubleshooting

If you have a question about using Jekyll, start a discussion on the [Jekyll Forum](https://talk.jekyllrb.com/) or [StackOverflow](https://stackoverflow.com/questions/tagged/jekyll). Other resources:

- [Ruby 101](https://jekyllrb.com/docs/ruby-101/)
- [Setting up a Jekyll site with GitHub Pages](https://jekyllrb.com/docs/github-pages/)
- [Configuring GitHub Metadata](https://github.com/jekyll/github-metadata/blob/master/docs/configuration.md#configuration) to work properly when developing locally and avoid `No GitHub API authentication could be found. Some fields may be missing or have incorrect data.` warnings.
