import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DocCard } from '../components/DocCard';
import { allSections, getDocBySlug, getSectionForDoc } from '../lib/content';

const steps = [
  {
    title: '先理解充值和额度',
    text: '从直接充值、订阅套餐、令牌、分组和计费关系开始，避免配置时选错分组。',
    docs: ['/guides/token-billing', '/guides/subscription', '/guides/token'],
  },
  {
    title: '再接入常用客户端',
    text: '优先用 CC Switch 跑通 Codex，再扩展 Claude Code、Cherry Studio 或其他工具。',
    docs: ['/apps/cc-switch', '/apps/cherry-studio', '/apps/cli-tools'],
  },
  {
    title: '最后验证 API 和 SDK',
    text: '开发场景优先走 OpenAI Compatible，需要原生协议时再看 Claude 或 Gemini。',
    docs: ['/api/openai-compatible', '/sdk/openai', '/examples/openai-compatible'],
  },
];

export function StartPage() {
  return (
    <div className="page-stack start-page">
      <section className="page-intro">
        <p className="eyebrow">Start</p>
        <h1>新手开始</h1>
        <p>按这个顺序读，能最快从充值、创建令牌、客户端配置走到 API 调用。</p>
      </section>

      <section className="start-steps">
        {steps.map((step, index) => (
          <article className="start-step" key={step.title}>
            <span className="start-step-index">{index + 1}</span>
            <div>
              <h2>{step.title}</h2>
              <p>{step.text}</p>
              <div className="start-step-docs">
                {step.docs.map((slug) => {
                  const doc = getDocBySlug(slug);
                  if (!doc) return null;
                  const section = getSectionForDoc(doc);
                  return <DocCard compact doc={doc} key={doc.slug} section={section} />;
                })}
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="group-panel">
        <h2>也可以直接按栏目进入</h2>
        <div className="section-nav section-nav-inline">
          {allSections.map((section) => (
            <Link className="section-nav-link" key={section.id} to={section.path}>
              <CheckCircle2 size={16} strokeWidth={3} />
              {section.title}
            </Link>
          ))}
        </div>
        <Link className="inline-link prominent-link" to="/faq">
          遇到问题先看常见问题
          <ArrowRight size={15} strokeWidth={3} />
        </Link>
      </section>
    </div>
  );
}
