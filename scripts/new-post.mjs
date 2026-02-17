import fs from 'node:fs/promises';
import path from 'node:path';

function slugify(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

const rawTitle = process.argv.slice(2).join(' ').trim();

if (!rawTitle) {
  console.error('Usage: npm run new:post -- "Post title"');
  process.exit(1);
}

const slug = slugify(rawTitle);
const date = new Date().toISOString().split('T')[0];
const filePath = path.join(process.cwd(), 'content', 'blog', `${slug}.md`);

try {
  await fs.access(filePath);
  console.error(`Post already exists: ${filePath}`);
  process.exit(1);
} catch {
  // file does not exist; continue
}

const template = `---
title: ${rawTitle}
description: Add a concise meta description for this article.
date: ${date}
author: Roberto Vinuya
category: Strategy
tags:
  - marketing
  - web
coverImage: /images/illustrations/blog-default.svg
draft: true
---
## Intro

Write your post introduction here.

## Key section

Add your main content.
`;

await fs.writeFile(filePath, template, 'utf8');
console.log(`Created new post: content/blog/${slug}.md`);
