import { DIFFICULTY_COLORS, CATEGORY_COLORS } from '../../utils/constants';

export function DifficultyBadge({ difficulty }) {
  const colors = DIFFICULTY_COLORS[difficulty];
  if (!colors) return null;

  const labels = { beginner: '初级', intermediate: '中级', advanced: '高级' };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colors.bg} ${colors.text}`}>
      {labels[difficulty] || difficulty}
    </span>
  );
}

export function CategoryBadge({ category }) {
  const colors = CATEGORY_COLORS[category];
  if (!colors) return null;

  const labels = {
    'text-generation': '文本生成',
    'image-processing': '图像处理',
    'code-assistant': '代码辅助',
    'audio-video': '音视频处理',
    productivity: '效率工具',
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colors.bg} ${colors.text}`}>
      {labels[category] || category}
    </span>
  );
}

export default function Badge({ type, value }) {
  if (type === 'difficulty') return <DifficultyBadge difficulty={value} />;
  if (type === 'category') return <CategoryBadge category={value} />;
  return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-700">{value}</span>;
}
