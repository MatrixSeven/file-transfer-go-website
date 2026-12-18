import fs from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';
import { remark } from 'remark';
import headingId from 'remark-heading-id';
import html from 'remark-html';
import gfm from 'remark-gfm';

export interface HelpSection {
  slug: string;
  title: string;
  order: number;
  contentHtml: string;
  children: { id: string; title: string; text: string }[];
}

const contentDir = path.join(process.cwd(), 'content/help');

export async function getHelpSections(): Promise<HelpSection[]> {
  const files = (await fs.readdir(contentDir)).filter(f => f.endsWith('.md')).sort();
  const processor = remark().use(gfm).use(headingId).use(html);
  const sections = await Promise.all(files.map(async file => {
    const { data, content } = matter(await fs.readFile(path.join(contentDir, file), 'utf8'));
    const slug = file.replace(/^\d+-/, '').replace(/\.md$/, '');
    const contentHtml = String(await processor.process(content)).replace(/id="user-content-/g, 'id="');

    // Use the rendered anchors for both navigation and the local search index.
    const headings = [...contentHtml.matchAll(/<h2 id="([\w-]+)">([^<]+)<\/h2>/g)];
    if (!headings.length || headings.length !== content.split(/^## /m).length - 1) {
      throw new Error(file + ' 中每个二级标题都需要纯文本和 {#id}');
    }
    const children = headings.map(([heading, id, title], index) => ({
      id, title,
      text: contentHtml.slice(headings[index].index! + heading.length, headings[index+1]?.index)
        .replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim(),
    }));
    return { slug, title: String(data.title), order: Number(data.order), contentHtml, children };
  }));

  const ids = sections.flatMap(s => [s.slug, ...s.children.map(c => c.id)]);
  const known = new Set(ids);
  if (known.size !== ids.length) throw new Error('帮助文档存在重复锚点');
  for (const section of sections) {
    for (const [, target] of section.contentHtml.matchAll(/href="#([^"]+)"/g)) {
      if (!known.has(target)) throw new Error(section.slug + ' 指向不存在的章节 #' + target);
    }
  }
  return sections.sort((a, b) => a.order - b.order);
}
