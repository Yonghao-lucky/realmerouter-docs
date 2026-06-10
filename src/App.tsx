import { Route, Routes } from 'react-router-dom';
import { LayoutRoute } from './components/Layout';
import { ArticlePage } from './pages/ArticlePage';
import { CategoryPage } from './pages/CategoryPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { StartPage } from './pages/StartPage';
import { StaticPage } from './pages/StaticPage';

function App() {
  return (
    <Routes>
      <Route element={<LayoutRoute />}>
        <Route index element={<HomePage />} />
        <Route path="start" element={<StartPage />} />
      </Route>
      <Route element={<LayoutRoute docsChrome />}>
        <Route path="faq" element={<StaticPage page="faq" />} />
        <Route path=":sectionId" element={<CategoryPage />} />
        <Route path=":sectionId/:docSlug" element={<ArticlePage />} />
      </Route>
      <Route element={<LayoutRoute />}>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
