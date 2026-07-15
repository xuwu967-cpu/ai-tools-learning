import { Link } from 'react-router-dom';
import { useToolsContext } from '../../context/ToolsContext';
import { CategoryBadge, DifficultyBadge } from '../common/Badge';

function ToolCard({ tool }) {
  return (
    <Link
      to={`/tools/${tool.id}`}
      className="group bg-white rounded-xl border border-gray-200 p-5 hover:shadow-lg hover:border-brand-200 transition-all hover:-translate-y-1"
    >
      <div className="flex items-start gap-3 mb-3">
        <span className="text-3xl flex-shrink-0">{tool.icon}</span>
        <div className="min-w-0">
          <h3 className="text-base font-bold text-gray-900 group-hover:text-brand-600 transition truncate">
            {tool.name}
          </h3>
          <p className="text-xs text-gray-400">{tool.vendor}</p>
        </div>
      </div>
      <p className="text-sm text-gray-500 mb-4 text-clamp-2">{tool.shortDescription}</p>
      <div className="flex items-center gap-2">
        <CategoryBadge category={tool.category} />
        <DifficultyBadge difficulty={tool.difficulty} />
      </div>
    </Link>
  );
}

export default function FeaturedTools() {
  const { tools } = useToolsContext();
  const featured = [...tools].sort((a, b) => b.popularity - a.popularity).slice(0, 8);

  return (
    <section className="py-16 md:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">热门AI工具</h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            精选最受欢迎的AI工具体验，快速找到适合你的选择
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {featured.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/tools"
            className="inline-flex items-center gap-1.5 text-brand-600 font-medium hover:text-brand-700 transition"
          >
            查看全部 {tools.length} 款工具
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
