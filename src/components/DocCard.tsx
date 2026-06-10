import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { DocMeta, SectionMeta } from '../types';

interface DocCardProps {
  doc: DocMeta;
  section?: SectionMeta;
  compact?: boolean;
}

export function DocCard({ doc, section, compact = false }: DocCardProps) {
  return (
    <Link className={compact ? 'entry-card entry-card-compact' : 'entry-card'} to={doc.slug}>
      <span className="entry-card-meta">{section?.title ?? doc.group}</span>
      <strong>{doc.title}</strong>
      <p>{doc.summary}</p>
      <span className="entry-card-arrow" aria-hidden="true">
        <ArrowRight size={18} strokeWidth={3} />
      </span>
    </Link>
  );
}
