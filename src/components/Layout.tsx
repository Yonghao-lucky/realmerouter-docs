import { Outlet } from 'react-router-dom';
import type { LayoutProps } from '../types';
import { BackToTop } from './BackToTop';
import { DocsSidebar } from './DocsSidebar';
import { Topbar } from './Topbar';

export function Layout({ children, docsChrome = false }: LayoutProps) {
  return (
    <div className={docsChrome ? 'app-shell app-shell-docs' : 'app-shell'}>
      <Topbar />
      <div className="app-frame">
        {docsChrome ? (
          <aside className="app-sidebar-column" aria-label="文档导航">
            <DocsSidebar />
          </aside>
        ) : null}
        <main className="app-content-column">{children}</main>
      </div>
      <BackToTop />
    </div>
  );
}

export function LayoutRoute({ docsChrome = false }: { docsChrome?: boolean }) {
  return (
    <Layout docsChrome={docsChrome}>
      <Outlet />
    </Layout>
  );
}
