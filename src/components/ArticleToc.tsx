import type { HeadingItem } from '../types';

interface ArticleTocProps {
  headings: HeadingItem[];
}

export function ArticleToc({ headings }: ArticleTocProps) {
  if (!headings.length) return null;

  return (
    <aside className="article-toc-shell">
      <p className="article-toc-label">On this page</p>
      <nav className="article-toc-list" aria-label="文章目录">
        {headings.map((heading) => (
          <a
            key={heading.id}
            className={
              heading.depth === 3
                ? 'article-toc-link is-level-3'
                : 'article-toc-link'
            }
            href={`#${heading.id}`}
          >
            {heading.text}
          </a>
        ))}
      </nav>
    </aside>
  );
}
