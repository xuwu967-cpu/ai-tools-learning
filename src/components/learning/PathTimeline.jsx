import { useParams, Link } from 'react-router-dom';
import { useToolsContext } from '../../context/ToolsContext';
import { DIFFICULTY_COLORS } from '../../utils/constants';

function PathStageCard({ stage, toolMap }) {
  const colors = DIFFICULTY_COLORS[stage.level] || DIFFICULTY_COLORS.beginner;

  return (
    <div className={`rounded-2xl border-2 ${colors.border} bg-white p-6 shadow-sm hover:shadow-md transition`}>
      <div className="flex items-center justify-between mb-3">
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${colors.bg} ${colors.text}`}>
          {stage.title}
        </span>
        <span className="text-xs text-gray-400 flex items-center gap-1">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {stage.estimatedTime}
        </span>
      </div>

      <p className="text-xs text-gray-500 mb-3">{stage.subtitle}</p>
      <p className="text-sm text-gray-600 mb-5">{stage.description}</p>

      {/* Goals */}
      <div className="mb-5">
        <h4 className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1.5">
          <span>🎯</span> 学习目标
        </h4>
        <ul className="space-y-1.5">
          {stage.goals.map((goal, i) => (
            <li key={i} className="text-xs text-gray-600 flex items-start gap-2">
              <span className={`mt-0.5 w-1 h-1 rounded-full flex-shrink-0 mt-1.5 ${colors.dot}`}></span>
              {goal}
            </li>
          ))}
        </ul>
      </div>

      {/* Tools */}
      <div>
        <h4 className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1.5">
          <span>🛠️</span> 推荐工具
        </h4>
        <div className="flex flex-wrap gap-2">
          {stage.toolIds.map((id) => {
            const tool = toolMap[id];
            if (!tool) return null;
            return (
              <Link
                key={id}
                to={`/tools/${id}`}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-50 hover:bg-brand-50 hover:text-brand-700 text-xs text-gray-600 transition border border-transparent hover:border-brand-200"
              >
                <span>{tool.icon}</span>
                <span>{tool.name}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Resource focus */}
      {stage.resourceFocus && (
        <p className="mt-4 text-xs text-gray-400 italic">
          📚 {stage.resourceFocus}
        </p>
      )}
    </div>
  );
}

export default function PathTimeline({ path }) {
  const { toolMap } = useToolsContext();

  return (
    <div className="relative max-w-3xl mx-auto px-4 py-12">
      {/* Vertical connector line */}
      <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-green-400 via-blue-500 to-purple-500 -translate-x-1/2 hidden md:block" />
      <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-green-400 via-blue-500 to-purple-500 md:hidden" />

      <div className="space-y-8">
        {path.stages.map((stage, index) => (
          <div
            key={stage.level}
            className={`relative flex ${
              index % 2 === 0 ? 'md:justify-start' : 'md:justify-end'
            }`}
          >
            {/* Timeline node */}
            <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-10">
              <div
                className={`w-8 h-8 rounded-full bg-white border-4 ${
                  stage.level === 'beginner' ? 'border-green-500' :
                  stage.level === 'intermediate' ? 'border-blue-500' :
                  'border-purple-500'
                } flex items-center justify-center shadow-sm`}
              >
                <span className={`text-xs font-bold ${
                  stage.level === 'beginner' ? 'text-green-600' :
                  stage.level === 'intermediate' ? 'text-blue-600' :
                  'text-purple-600'
                }`}>
                  {index + 1}
                </span>
              </div>
            </div>

            {/* Card */}
            <div
              className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${
                index % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto'
              }`}
            >
              <PathStageCard stage={stage} toolMap={toolMap} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
