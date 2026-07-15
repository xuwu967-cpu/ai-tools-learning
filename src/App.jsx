import { HashRouter, Routes, Route } from 'react-router-dom';
import { ToolsProvider } from './context/ToolsContext';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import ToolsPage from './pages/ToolsPage';
import ToolDetailPage from './pages/ToolDetailPage';
import LearningPathsPage from './pages/LearningPathsPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <ToolsProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="tools" element={<ToolsPage />} />
            <Route path="tools/:id" element={<ToolDetailPage />} />
            <Route path="learning-paths" element={<LearningPathsPage />} />
            <Route path="learning-paths/:pathId" element={<LearningPathsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </HashRouter>
    </ToolsProvider>
  );
}
