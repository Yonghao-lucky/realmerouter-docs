import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { ArticleToc } from '../components/ArticleToc';
import { MarkdownRenderer } from '../components/MarkdownRenderer';
import {
  extractHeadings,
  getAdjacentDocs,
  getDocBySlug,
  getMarkdown,
  getSectionForDoc,
} from '../lib/content';
import { NotFoundPage } from './NotFoundPage';

export function ArticlePage() {
  const location = useLocation();
  const doc = getDocBySlug(location.pathname);

  if (!doc) return <NotFoundPage />;

  const markdown = getMarkdown(doc.markdownPath);
  const headings = extractHeadings(markdown);
  const section = getSectionForDoc(doc);
  const adjacent = getAdjacentDocs(doc);

  return (
    <div className="page-stack article-page">
      <div className="article-layout">
        <section className="article-header article-layout-header">
          <div className="article-header-main">
            <p className="eyebrow">{section?.title ?? doc.group}</p>
            <h1>{doc.title}</h1>
            <p className="article-summary">{doc.summary}</p>
          </div>
        </section>

        <section className="article-shell article-layout-body">
          <MarkdownRenderer markdown={markdown} />
          <nav className="article-row-actions" aria-label="上一篇和下一篇">
            {adjacent.previous ? (
              <Link className="article-row article-row-nav" to={adjacent.previous.slug}>
                <ArrowLeft size={18} strokeWidth={3} />
                <span>
                  <small>上一篇</small>
                  {adjacent.previous.title}
                </span>
              </Link>
            ) : <span />}
            {adjacent.next ? (
              <Link className="article-row article-row-nav article-row-nav-next" to={adjacent.next.slug}>
                <span>
                  <small>下一篇</small>
                  {adjacent.next.title}
                </span>
                <ArrowRight size={18} strokeWidth={3} />
              </Link>
            ) : null}
          </nav>
        </section>

        <ArticleToc headings={headings} />
      </div>
    </div>
  );
}
