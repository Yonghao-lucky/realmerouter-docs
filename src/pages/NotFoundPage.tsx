import { Home } from 'lucide-react';
import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="page-stack not-found-page">
      <section className="route-loading-panel">
        <p className="eyebrow">404</p>
        <h1>页面没有找到</h1>
        <p>这个地址暂时没有对应的 RealmeRouter 文档。可以回到首页，或从顶部搜索继续找。</p>
        <Link className="button-primary" to="/">
          <Home size={18} strokeWidth={3} />
          回到首页
        </Link>
      </section>
    </div>
  );
}
