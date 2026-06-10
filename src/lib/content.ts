import GithubSlugger from 'github-slugger';
import { docs, sections } from '../data/docs';
import type { DocMeta, HeadingItem, SectionMeta } from '../types';

const markdownModules = import.meta.glob('../../content/**/*.md', {
  eager: true,
  import: 'default',
  query: '?raw',
}) as Record<string, string>;

const markdownByPath = Object.fromEntries(
  Object.entries(markdownModules).map(([key, value]) => [
    key.replace(/^.*content\//, 'content/'),
    value,
  ]),
);

export const allSections = sections;
export const allDocs = [...docs].sort((a, b) => {
  if (a.group !== b.group) return a.group.localeCompare(b.group);
  return a.order - b.order || a.title.localeCompare(b.title);
});

export function getMarkdown(markdownPath: string) {
  return markdownByPath[markdownPath] ?? '';
}

export function getPageMarkdown(page: 'faq') {
  return getMarkdown(`content/pages/${page}.md`);
}

export function getSection(sectionId: string | undefined) {
  return allSections.find((section) => section.id === sectionId);
}

export function getDocBySlug(slug: string) {
  return docs.find((doc) => doc.slug === slug);
}

export function getDocsForSection(sectionId: string | undefined) {
  return docs
    .filter((doc) => doc.group === sectionId)
    .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
}

export function getRecommendedDocs(section: SectionMeta) {
  const count = section.recommendedCount ?? 2;
  return getDocsForSection(section.id).slice(0, count);
}

export function getDocsByBucket(section: SectionMeta) {
  const sectionDocs = getDocsForSection(section.id);
  if (!section.secondaryGroups?.length) {
    return [{ id: '__all', title: '全部文档', description: '', docs: sectionDocs }];
  }

  const byBucket = new Map<string, DocMeta[]>();
  for (const doc of sectionDocs) {
    const bucket = doc.bucket ?? '__ungrouped';
    const bucketDocs = byBucket.get(bucket) ?? [];
    bucketDocs.push(doc);
    byBucket.set(bucket, bucketDocs);
  }

  const grouped = section.secondaryGroups
    .map((group) => ({ ...group, docs: byBucket.get(group.id) ?? [] }))
    .filter((group) => group.docs.length > 0);

  const ungrouped = byBucket.get('__ungrouped');
  if (ungrouped?.length) {
    grouped.push({ id: '__ungrouped', title: '其他', description: '', docs: ungrouped });
  }

  return grouped;
}

export function getAdjacentDocs(doc: DocMeta) {
  const sectionDocs = getDocsForSection(doc.group);
  const index = sectionDocs.findIndex((item) => item.slug === doc.slug);
  return {
    previous: index > 0 ? sectionDocs[index - 1] : undefined,
    next: index >= 0 && index < sectionDocs.length - 1 ? sectionDocs[index + 1] : undefined,
  };
}

export function getSectionForDoc(doc: DocMeta | undefined) {
  return doc ? getSection(doc.group) : undefined;
}

export function extractPlainText(markdown: string) {
  return markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*]\([^)]+\)/g, ' ')
    .replace(/\[([^\]]+)]\([^)]+\)/g, '$1')
    .replace(/[#>*_`|~-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function extractHeadings(markdown: string): HeadingItem[] {
  const slugger = new GithubSlugger();
  return markdown
    .split('\n')
    .map((line) => line.match(/^(#{2,3})\s+(.+)$/))
    .filter((match): match is RegExpMatchArray => Boolean(match))
    .map((match) => {
      const text = match[2].replace(/\s+#*$/, '').trim();
      return {
        id: slugger.slug(text),
        depth: match[1].length as 2 | 3,
        text,
      };
    });
}
