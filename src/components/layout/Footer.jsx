import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 bg-gradient-to-br from-brand-500 to-brand-700 rounded-lg flex items-center justify-center text-white text-lg font-bold">
                A
              </div>
              <span className="text-lg font-bold text-white">
                AI<span className="text-brand-400">学堂</span>
              </span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed">
              系统学习AI工具的导航平台，从入门到进阶，助你掌握AI时代必备技能。
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-semibold mb-3">快速导航</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-white transition">首页</Link></li>
              <li><Link to="/tools" className="hover:text-white transition">工具库</Link></li>
              <li><Link to="/learning-paths" className="hover:text-white transition">学习路径</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-white font-semibold mb-3">工具分类</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/tools?category=text-generation" className="hover:text-white transition">文本生成</Link></li>
              <li><Link to="/tools?category=image-processing" className="hover:text-white transition">图像处理</Link></li>
              <li><Link to="/tools?category=code-assistant" className="hover:text-white transition">代码辅助</Link></li>
              <li><Link to="/tools?category=audio-video" className="hover:text-white transition">音视频处理</Link></li>
              <li><Link to="/tools?category=productivity" className="hover:text-white transition">效率工具</Link></li>
            </ul>
          </div>

          {/* Learning paths */}
          <div>
            <h4 className="text-white font-semibold mb-3">学习路径</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/learning-paths/ai-writing-path" className="hover:text-white transition">AI写作路径</Link></li>
              <li><Link to="/learning-paths/ai-art-path" className="hover:text-white transition">AI绘画路径</Link></li>
              <li><Link to="/learning-paths/ai-coding-path" className="hover:text-white transition">AI编程路径</Link></li>
              <li><Link to="/learning-paths/ai-video-path" className="hover:text-white transition">AI视频路径</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
          <p>AI学堂 - 系统学习AI工具的导航平台 | 数据仅供参考，请以各工具官网信息为准</p>
        </div>
      </div>
    </footer>
  );
}
