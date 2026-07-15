export const CATEGORIES = {
  'text-generation': { label: '文本生成', icon: '\u{1F4DD}', color: 'blue' },
  'image-processing': { label: '图像处理', icon: '\u{1F3A8}', color: 'purple' },
  'code-assistant': { label: '代码辅助', icon: '\u{1F4BB}', color: 'green' },
  'audio-video': { label: '音视频处理', icon: '\u{1F3AC}', color: 'orange' },
  'productivity': { label: '效率工具', icon: '\u26A1', color: 'yellow' },
};

export const DIFFICULTIES = {
  beginner: { label: '初级', color: 'green' },
  intermediate: { label: '中级', color: 'blue' },
  advanced: { label: '高级', color: 'purple' },
};

export const DIFFICULTY_COLORS = {
  beginner: {
    bg: 'bg-green-100',
    text: 'text-green-700',
    border: 'border-green-300',
    dot: 'bg-green-500',
  },
  intermediate: {
    bg: 'bg-blue-100',
    text: 'text-blue-700',
    border: 'border-blue-300',
    dot: 'bg-blue-500',
  },
  advanced: {
    bg: 'bg-purple-100',
    text: 'text-purple-700',
    border: 'border-purple-300',
    dot: 'bg-purple-500',
  },
};

export const CATEGORY_COLORS = {
  'text-generation': {
    bg: 'bg-blue-100',
    text: 'text-blue-700',
    border: 'border-blue-300',
  },
  'image-processing': {
    bg: 'bg-purple-100',
    text: 'text-purple-700',
    border: 'border-purple-300',
  },
  'code-assistant': {
    bg: 'bg-green-100',
    text: 'text-green-700',
    border: 'border-green-300',
  },
  'audio-video': {
    bg: 'bg-orange-100',
    text: 'text-orange-700',
    border: 'border-orange-300',
  },
  'productivity': {
    bg: 'bg-yellow-100',
    text: 'text-yellow-700',
    border: 'border-yellow-300',
  },
};
