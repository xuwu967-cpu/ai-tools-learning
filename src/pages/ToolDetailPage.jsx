import { useParams, Link } from 'react-router-dom';
import { useToolsContext } from '../context/ToolsContext';
import { CategoryBadge, DifficultyBadge } from '../components/common/Badge';
import ToolCard from '../components/tools/ToolCard';

export default function ToolDetailPage() {
  const { id } = useParams();
  const { toolMap, tools } = useToolsContext();
  const tool = toolMap[id];

  if (!tool) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <span className="text-6xl mb-4 block">🤷</span>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">未找到该工具</h2>
        <p className="text-gray-500 mb-6">可能已被移除或链接无效</p>
        <Link to="/tools" className="text-brand-600 hover:text-brand-700 font-medium">
          返回工具库
        </Link>
      </div>
    );
  }

  const relatedTools = tools
    .filter((t) => t.category === tool.category && t.id !== tool.id)
    .slice(0, 4);

  const videoResources = tool.resources.filter((r) => r.type === 'video');
  const docResources = tool.resources.filter((r) => r.type === 'doc');

  return (
    <div className="animate-fade-in">
      {/* Back button */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-6">
        <Link
          to="/tools"
          className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-brand-600 transition"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          返回工具库
        </Link>
      </div>

      {/* Tool Header */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 pb-6">
        <div className="flex flex-col sm:flex-row sm:items-start gap-5">
          <span className="text-5xl flex-shrink-0">{tool.icon}</span>
          <div className="flex-1 min-w-0">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">{tool.name}</h1>
            <p className="text-gray-500 mb-3">{tool.vendor}</p>
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <CategoryBadge category={tool.category} />
              <DifficultyBadge difficulty={tool.difficulty} />
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                tool.isFree
                  ? 'bg-green-100 text-green-700'
                  : 'bg-orange-100 text-orange-700'
              }`}>
                {tool.isFree ? '免费' : '付费'}
              </span>
            </div>
            <div className="flex flex-wrap gap-3">
              {tool.website && (
                <a
                  href={tool.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-brand-600 text-white text-sm font-medium rounded-lg hover:bg-brand-700 transition shadow-sm"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  访问官网
                </a>
              )}
              {tool.officialDocs && (
                <a
                  href={tool.officialDocs}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-white text-gray-700 text-sm font-medium rounded-lg border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  官方文档
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 border-t">
        <h2 className="text-xl font-bold text-gray-900 mb-4">工具介绍</h2>
        <p className="text-gray-600 leading-relaxed mb-6">{tool.longDescription}</p>

        <h3 className="text-lg font-semibold text-gray-900 mb-3">核心功能</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {tool.features.map((feature, i) => (
            <div key={i} className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 rounded-lg px-4 py-3">
              <span className="w-5 h-5 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center text-xs flex-shrink-0">
                ✓
              </span>
              {feature}
            </div>
          ))}
        </div>
      </div>

      {/* Learning Resources */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 border-t">
        <h2 className="text-xl font-bold text-gray-900 mb-6">学习资源</h2>

        {videoResources.length > 0 && (
          <div className="mb-8">
            <h3 className="text-base font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <span className="text-lg">📺</span> 视频教程 (B站)
            </h3>
            <div className="space-y-3">
              {videoResources.map((res) => (
                <a
                  key={res.id}
                  href={res.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-4 rounded-xl border border-gray-200 hover:border-brand-300 hover:bg-brand-50/30 transition group"
                >
                  <div className="w-28 h-16 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden">
                    <svg className="w-8 h-8 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-gray-900 group-hover:text-brand-600 transition line-clamp-2">
                      {res.title}
                    </h4>
                    <div className="flex items-center gap-3 mt-2 text-xs text-gray-400">
                      {res.duration && <span>⏱ {res.duration}</span>}
                      {res.difficulty && (
                        <span className={`px-1.5 py-0.5 rounded text-xs ${
                          res.difficulty === 'beginner' ? 'bg-green-100 text-green-600' :
                          res.difficulty === 'intermediate' ? 'bg-blue-100 text-blue-600' :
                          'bg-purple-100 text-purple-600'
                        }`}>
                          {res.difficulty === 'beginner' ? '初级' : res.difficulty === 'intermediate' ? '中级' : '高级'}
                        </span>
                      )}
                    </div>
                  </div>
                  <svg className="w-5 h-5 text-gray-300 group-hover:text-brand-500 transition flex-shrink-0 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        )}

        {docResources.length > 0 && (
          <div>
            <h3 className="text-base font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <span className="text-lg">📄</span> 官方文档
            </h3>
            <div className="space-y-2">
              {docResources.map((res) => (
                <a
                  key={res.id}
                  href={res.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 rounded-xl border border-gray-200 hover:border-brand-300 hover:bg-brand-50/30 transition group"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl">📄</span>
                    <span className="text-sm font-medium text-gray-900 group-hover:text-brand-600 transition">
                      {res.title}
                    </span>
                  </div>
                  <span className="text-sm text-brand-600 group-hover:text-brand-700 font-medium">
                    查看文档 →
                  </span>
                </a>
              ))}
            </div>
          </div>
        )}

        {videoResources.length === 0 && docResources.length === 0 && (
          <p className="text-gray-500 text-sm">暂无学习资源，请前往官网查看</p>
        )}
      </div>

      {/* Related Tools */}
      {relatedTools.length > 0 && (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 border-t">
          <h2 className="text-xl font-bold text-gray-900 mb-6">相关工具</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedTools.map((t) => (
              <ToolCard key={t.id} tool={t} />
            ))}
          </div>
        </div>
      )}

      <div className="h-16" />
    </div>
  );
}
