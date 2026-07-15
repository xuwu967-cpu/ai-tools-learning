import { Link } from 'react-router-dom';
import { CategoryBadge, DifficultyBadge } from '../common/Badge';

export default function ToolCard({ tool }) {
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
