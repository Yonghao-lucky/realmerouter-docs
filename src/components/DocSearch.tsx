import { Search, X } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { allDocs, allSections, extractPlainText, getMarkdown } from '../lib/content';

interface DocSearchProps {
  onNavigate?: () => void;
}

export function DocSearch({ onNavigate }: DocSearchProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const index = useMemo(
    () =>
      allDocs.map((doc) => {
        const section = allSections.find((item) => item.id === doc.group);
        const body = extractPlainText(getMarkdown(doc.markdownPath));
        return {
          doc,
          section,
          haystack: `${doc.title} ${doc.summary} ${section?.title ?? ''} ${body}`.toLowerCase(),
        };
      }),
    [],
  );

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return [];
    return index
      .filter((item) => item.haystack.includes(normalized))
      .map((item) => ({
        ...item,
        score:
          (item.doc.title.toLowerCase().includes(normalized) ? 3 : 0) +
          (item.doc.summary.toLowerCase().includes(normalized) ? 2 : 0) +
          (item.haystack.includes(normalized) ? 1 : 0),
      }))
      .sort((a, b) => b.score - a.score || a.doc.order - b.doc.order)
      .slice(0, 8);
  }, [index, query]);

  const isOpen = query.trim().length > 0;

  return (
    <div className="doc-search">
      <label className="doc-search-label" htmlFor="doc-search">
        搜索文档
      </label>
      <div className={isOpen ? 'doc-search-field is-open' : 'doc-search-field'}>
        <span className="doc-search-icon" aria-hidden="true">
          <Search size={16} strokeWidth={3} />
        </span>
        <input
          ref={inputRef}
          id="doc-search"
          className="doc-search-input"
          value={query}
          placeholder="搜索教程、API、工具..."
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              setQuery('');
              inputRef.current?.blur();
            }
          }}
        />
        {query ? (
          <button
            className="icon-button icon-button-plain"
            type="button"
            aria-label="清空搜索"
            onClick={() => setQuery('')}
          >
            <X size={16} strokeWidth={3} />
          </button>
        ) : null}
      </div>

      {isOpen ? (
        <div className="doc-search-panel">
          {results.length ? (
            <div className="doc-search-results">
              {results.map(({ doc, section }) => (
                <Link
                  key={doc.slug}
                  className="doc-search-result"
                  to={doc.slug}
                  onClick={() => {
                    setQuery('');
                    onNavigate?.();
                  }}
                >
                  <span className="doc-search-meta">
                    <span className="doc-search-group">{section?.title ?? doc.group}</span>
                  </span>
                  <strong>{doc.title}</strong>
                  <p>{doc.summary}</p>
                </Link>
              ))}
            </div>
          ) : (
            <div className="doc-search-empty">
              <strong>没有找到相关内容</strong>
              <p>换个关键词试试，比如 Codex、OpenAI、令牌、订阅。</p>
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}
