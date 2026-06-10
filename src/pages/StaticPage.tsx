import { ArticleToc } from '../components/ArticleToc';
import { MarkdownRenderer } from '../components/MarkdownRenderer';
import { extractHeadings, getPageMarkdown } from '../lib/content';

interface StaticPageProps {
  page: 'faq';
}

const pageMeta = {
  faq: {
    eyebrow: '常见问题',
    title: '常见问题',
    summary: '这里收集最常见的报错、模型分组、配置等问题。遇到问题时先从这里排查。',
  },
};

export function StaticPage({ page }: StaticPageProps) {
  const meta = pageMeta[page];
  const markdown = getPageMarkdown(page);
  const headings = extractHeadings(markdown);

  return (
    <div className="page-stack article-page">
      <div className="article-layout">
        <section className="article-header article-layout-header">
          <div className="article-header-main">
            <p className="eyebrow">{meta.eyebrow}</p>
            <h1>{meta.title}</h1>
            <p className="article-summary">{meta.summary}</p>
          </div>
        </section>
        <section className="article-shell article-layout-body">
          <MarkdownRenderer markdown={markdown} />
        </section>
        <ArticleToc headings={headings} />
      </div>
    </div>
  );
}
