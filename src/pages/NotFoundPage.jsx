import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4">
      <span className="text-8xl mb-6">🔮</span>
      <h1 className="text-4xl font-bold text-gray-900 mb-3">404</h1>
      <p className="text-gray-500 text-lg mb-8">页面不存在或已被移除</p>
      <Link
        to="/"
        className="px-6 py-3 bg-brand-600 text-white font-medium rounded-xl hover:bg-brand-700 transition shadow-sm"
      >
        返回首页
      </Link>
    </div>
  );
}
