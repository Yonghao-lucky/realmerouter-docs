import GithubSlugger from 'github-slugger';
import type { ComponentProps, ReactNode } from 'react';
import ReactMarkdown from 'react-markdown';
import { Link } from 'react-router-dom';
import remarkGfm from 'remark-gfm';
import { nodeText } from '../lib/markdown';

interface MarkdownRendererProps {
  markdown: string;
}

type AnchorProps = ComponentProps<'a'>;
type ImgProps = ComponentProps<'img'>;
type HeadingProps = ComponentProps<'h2'>;

function ExternalAnchor({ href, children, ...props }: AnchorProps) {
  if (!href) return <>{children}</>;
  if (href.startsWith('/')) {
    return (
      <Link to={href} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} rel="noreferrer" target="_blank" {...props}>
      {children}
    </a>
  );
}

function FigureImage({ alt = '', ...props }: ImgProps) {
  return (
    <span className="prose-figure">
      <img className="prose-image" alt={alt} loading="lazy" {...props} />
      {alt ? <span className="prose-caption">{alt}</span> : null}
    </span>
  );
}

function renderHeading(
  Tag: 'h2' | 'h3',
  slugger: GithubSlugger,
  children: ReactNode,
  props: HeadingProps,
) {
  const text = nodeText(children).trim();
  const id = slugger.slug(text);
  return (
    <Tag id={id} {...props}>
      {children}
    </Tag>
  );
}

export function MarkdownRenderer({ markdown }: MarkdownRendererProps) {
  const slugger = new GithubSlugger();

  return (
    <article className="prose">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        urlTransform={(url, key) => {
          if (key === 'src' && url.startsWith('data:image/svg+xml')) return url;
          return url;
        }}
        components={{
          a: ExternalAnchor,
          img: FigureImage,
          table: ({ children }) => (
            <div className="table-wrap">
              <table>{children}</table>
            </div>
          ),
          h2: ({ children, ...props }) => renderHeading('h2', slugger, children, props),
          h3: ({ children, ...props }) => renderHeading('h3', slugger, children, props),
        }}
      >
        {markdown}
      </ReactMarkdown>
    </article>
  );
}
