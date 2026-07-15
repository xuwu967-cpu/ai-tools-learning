import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useToolsContext } from '../context/ToolsContext';
import PathTimeline from '../components/learning/PathTimeline';

export default function LearningPathsPage() {
  const { pathId } = useParams();
  const navigate = useNavigate();
  const { learningPaths } = useToolsContext();
  const [selectedPath, setSelectedPath] = useState(null);

  useEffect(() => {
    if (learningPaths.length > 0) {
      const target = pathId
        ? learningPaths.find((p) => p.id === pathId)
        : learningPaths[0];
      setSelectedPath(target || learningPaths[0]);
    }
  }, [pathId, learningPaths]);

  if (!selectedPath) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <span className="text-6xl mb-4 block">🗺️</span>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">暂无学习路径</h2>
        <p className="text-gray-500">请稍后重试</p>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="bg-gradient-to-br from-brand-50 to-blue-50 py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">学习路径</h1>
          <p className="text-gray-500">系统化的AI工具学习路线图，从入门到精通</p>

          {/* Path tabs */}
          <div className="flex gap-2 mt-6 overflow-x-auto pb-2">
            {learningPaths.map((path) => (
              <button
                key={path.id}
                onClick={() => navigate(`/learning-paths/${path.id}`)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition border ${
                  selectedPath.id === path.id
                    ? 'bg-white text-gray-900 border-gray-300 shadow-sm'
                    : 'bg-transparent text-gray-500 border-transparent hover:border-gray-300 hover:text-gray-700'
                }`}
              >
                <span>{path.icon}</span>
                {path.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Path Overview */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div
          className="rounded-2xl p-8 text-white relative overflow-hidden"
          style={{ backgroundColor: selectedPath.color }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent"></div>
          <div className="relative">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">{selectedPath.icon}</span>
              <h2 className="text-2xl sm:text-3xl font-bold">{selectedPath.title}</h2>
            </div>
            <p className="text-white/90 max-w-2xl mb-6">{selectedPath.description}</p>
            <div className="flex flex-wrap gap-4 text-sm text-white/80">
              <span className="flex items-center gap-1.5 bg-white/20 rounded-lg px-3 py-1.5">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                {selectedPath.targetAudience}
              </span>
              <span className="flex items-center gap-1.5 bg-white/20 rounded-lg px-3 py-1.5">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                预计 {selectedPath.totalTime}
              </span>
              <span className="flex items-center gap-1.5 bg-white/20 rounded-lg px-3 py-1.5">
                共 {selectedPath.stages.length} 个阶段
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <PathTimeline path={selectedPath} />

      <div className="h-12" />
    </div>
  );
}
