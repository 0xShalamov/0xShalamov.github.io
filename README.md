# SHALAMOV / LOG

A dark, minimalist blog for GitHub Pages. Built with Jekyll, with no JavaScript framework, database, or externally hosted fonts.

## Quick Start

1. Create a public GitHub repository named `username.github.io`, or use a regular repository for a project page.
2. Upload every project file to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**, then choose `main` and `/ (root)`.
5. GitHub will publish the site at the address shown in the Pages settings.

If the repository is not named `username.github.io`—for example, if it is called `blog`—set the following in `_config.yml`:

```yml
baseurl: "/blog"
```

Set `baseurl: ""` again after connecting a custom domain.

## Custom Domain

Open **Settings → Pages → Custom domain** and enter your domain. For a subdomain such as `blog.example.com`, create a CNAME record with your DNS provider that points to `username.github.io`. Then enable **Enforce HTTPS**.

GitHub normally creates the `CNAME` file automatically. To add it manually, rename `CNAME.example` to `CNAME` and replace its content with your domain, without `https://`.

Official guide: https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site

## Add an Article

Create `_posts/YYYY-MM-DD-slug.md`:

```md
---
title: "Article title"
description: "A short description for cards and search engines."
category: "Topic"
tags: [tag-one, tag-two]
reading_time: "5 min"
index: "004"
side_note: "A short thought for the side column."
---

Write the article in Markdown.

## Subheading

A regular paragraph with **bold text**, [a link](https://example.com), and more.
```

Jekyll automatically adds the article to the home page, archive, and search.

## Personalization

- Site title, description, author, and social links: `_config.yml`.
- Home page copy: `index.html`.
- Author page: `about/index.html`.
- Colors and typography: variables at the top of `assets/css/styles.css`.
- Custom domain template: `CNAME.example`.

## Local Development

Install Ruby and Bundler, then run:

```bash
bundle install
bundle exec jekyll serve
```

The site will be available at `http://127.0.0.1:4000`.
