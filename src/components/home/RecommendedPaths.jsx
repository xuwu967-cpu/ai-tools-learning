import { Link } from 'react-router-dom';
import { useToolsContext } from '../../context/ToolsContext';
import { CATEGORIES, DIFFICULTY_COLORS } from '../../utils/constants';

export default function RecommendedPaths() {
  const { learningPaths } = useToolsContext();

  return (
    <section className="py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">推荐学习路径</h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            从入门到进阶，选择适合你的学习路线，系统掌握AI工具技能
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {learningPaths.map((path) => (
            <Link
              key={path.id}
              to={`/learning-paths/${path.id}`}
              className="group relative rounded-2xl border border-gray-200 bg-white p-6 hover:shadow-lg hover:border-gray-300 transition-all hover:-translate-y-1"
            >
              <div
                className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
                style={{ backgroundColor: path.color }}
              />
              <span className="text-3xl mb-4 block">{path.icon}</span>
              <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-brand-600 transition">
                {path.title}
              </h3>
              <p className="text-sm text-gray-500 mb-4 line-clamp-2">{path.description}</p>
              <div className="flex items-center gap-3 text-xs text-gray-400">
                <span className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {path.totalTime}
                </span>
                <span>{path.stages.length}个阶段</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
