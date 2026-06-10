import { ArrowRight, BookOpen, CircleHelp, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/site';
import { allSections, getRecommendedDocs } from '../lib/content';

const quickLinks = [
  { to: '/start', label: '新手开始', icon: Sparkles },
  { to: '/faq', label: '常见问题', icon: CircleHelp },
];

export function HomePage() {
  return (
    <div className="page-stack docs-portal-page">
      <section className="hero-panel docs-portal-hero">
        <p className="eyebrow">RealmeRouter Docs</p>
        <h1>先配置 Codex，再让 RealmeRouter 跑通每个工具</h1>
        <h2>充值教程、客户端接入、API、SDK、调用示例和 AI 使用指南都在这里。</h2>
        <p>
          从订阅充值、令牌创建到客户端配置，按步骤完成接入；配置完不能用时，
          再按常见问题逐项排查，快速定位地址、模型和令牌问题。
        </p>
        <div className="hero-actions">
          <Link className="button-primary" to="/start">
            <Sparkles size={18} strokeWidth={3} />
            新手开始
          </Link>
          <Link className="button-secondary" to="/apps/cc-switch">
            <BookOpen size={18} strokeWidth={3} />
            先看 CC Switch
          </Link>
        </div>
      </section>

      <section className="portal-quick-grid" aria-label="快捷入口">
        {quickLinks.map((item) => {
          const Icon = item.icon;
          return (
            <Link className="portal-quick-card" key={item.to} to={item.to}>
              <span className="portal-quick-icon">
                <Icon size={22} strokeWidth={3} />
              </span>
              <strong>{item.label}</strong>
              <ArrowRight size={18} strokeWidth={3} />
            </Link>
          );
        })}
        <a className="portal-quick-card" href={siteConfig.consoleUrl} rel="noreferrer" target="_blank">
          <span className="portal-quick-icon">
            <ArrowRight size={22} strokeWidth={3} />
          </span>
          <strong>打开控制台</strong>
          <ArrowRight size={18} strokeWidth={3} />
        </a>
      </section>

      <section className="section-grid" aria-label="文档栏目">
        {allSections.map((section, index) => {
          const recommended = getRecommendedDocs(section);
          return (
            <Link
              className={`section-card section-card-${(index % 6) + 1}`}
              key={section.id}
              to={section.path}
            >
              <span className="section-card-kicker">{String(index + 1).padStart(2, '0')}</span>
              <h2>{section.title}</h2>
              <p>{section.description}</p>
              <ul>
                {recommended.map((doc) => (
                  <li key={doc.slug}>{doc.title}</li>
                ))}
              </ul>
            </Link>
          );
        })}
      </section>
    </div>
  );
}
