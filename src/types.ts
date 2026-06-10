import type { ReactNode } from 'react';

export type SectionTone =
  | 'buy'
  | 'apps'
  | 'api'
  | 'sdk'
  | 'examples'
  | 'tools';

export interface SiteConfig {
  name: string;
  shortName: string;
  description: string;
  consoleUrl: string;
  purchaseUrl: string;
  supportUrl: string;
}

export interface SectionSubGroup {
  id: string;
  title: string;
  description: string;
}

export interface SectionMeta {
  id: string;
  title: string;
  path: string;
  description: string;
  tone: SectionTone;
  recommendedTitle: string;
  recommendedDescription: string;
  recommendedCount?: number;
  secondaryGroups?: SectionSubGroup[];
  sidebarSubGroups?: boolean;
}

export interface DocMeta {
  sourceKey: string;
  title: string;
  slug: string;
  group: string;
  summary: string;
  order: number;
  bucket?: string;
  markdownPath: string;
}

export interface HeadingItem {
  id: string;
  depth: 2 | 3;
  text: string;
}

export interface LayoutProps {
  children: ReactNode;
  docsChrome?: boolean;
}
