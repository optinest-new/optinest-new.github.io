# Optinest Digital - Flat-File CMS Website

Production-ready Next.js digital marketing site with markdown content.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- Flat-file content in `content/`
- Markdown parsing with `gray-matter` + `remark`

## Routes

- `/`
- `/about`
- `/contact`
- `/services`
- `/services/web-design`
- `/services/web-development`
- `/services/seo`
- `/blog`
- `/blog/page/[page]`
- `/blog/[slug]`

## Content workflow

- Global settings: `content/settings/site.md`
- Homepage/about/contact: `content/pages/*.md`
- Services: `content/services/*.md`
- Blog posts: `content/blog/*.md`

### Create a new blog post

```bash
npm run new:post -- "How to improve landing page conversion"
```

This creates a markdown file in `content/blog/` with required frontmatter.

## Local development

```bash
npm install
npm run dev
```

## Decap CMS

This project is Decap CMS compatible via `/admin`.

- Admin app: `public/admin/index.html`
- CMS config: `public/admin/config.yml`

### Configure backend

Update `public/admin/config.yml`:

- `backend.repo`: set to your real GitHub repo (`owner/repo`)
- `backend.branch`: set your default branch

### Local CMS editing

```bash
npm run cms:dev
```

Then open `/admin` while `npm run dev` is running.

## Production build

```bash
npm run build
npm run start
```

## SEO included

- Page-level `metadata` configuration
- Blog `BlogPosting` JSON-LD
- FAQ schema on homepage
- Breadcrumb schema on blog detail
- Dynamic blog sitemap (`/sitemap-blog.xml`)
- Sitemap index (`/sitemap.xml`)
- `robots.txt`
- `llms.txt`
# optinest-new.github.io
