import { Link, useParams } from 'react-router-dom';
import { DocCard } from '../components/DocCard';
import { getDocsByBucket, getRecommendedDocs, getSection } from '../lib/content';
import { NotFoundPage } from './NotFoundPage';

export function CategoryPage() {
  const { sectionId } = useParams();
  const section = getSection(sectionId);

  if (!section) return <NotFoundPage />;

  const recommended = getRecommendedDocs(section);
  const groups = getDocsByBucket(section);

  return (
    <div className="page-stack category-page">
      <section className="page-intro">
        <p className="eyebrow">{section.title}</p>
        <h1>{section.title}</h1>
        <p>{section.description}</p>
      </section>

      {recommended.length ? (
        <section className="recommended-panel">
          <div>
            <h2>{section.recommendedTitle}</h2>
            <p>{section.recommendedDescription}</p>
          </div>
          <div className="recommended-list">
            {recommended.map((doc) => (
              <DocCard doc={doc} key={doc.slug} section={section} />
            ))}
          </div>
        </section>
      ) : null}

      <section className="category-buckets">
        {groups.map((group) => (
          <div className="category-bucket" key={group.id}>
            <div className="category-bucket-heading">
              <h2>{group.title}</h2>
              {group.description ? <p>{group.description}</p> : null}
            </div>
            <div className="article-grid">
              {group.docs.map((doc) => (
                <DocCard doc={doc} key={doc.slug} section={section} />
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="group-panel">
        <h2>没有找到要接入的工具？</h2>
        <p>先看 OpenAI Compatible 的基本接入方式，再把对应客户端里的 Base URL、API Key 和模型 ID 填进去。</p>
        <Link className="button-secondary" to="/api/openai-compatible">
          OpenAI 兼容接入
        </Link>
      </section>
    </div>
  );
}
