import { useState } from 'react';
import { useToolsContext } from '../context/ToolsContext';
import { CATEGORIES, DIFFICULTIES } from '../utils/constants';
import SearchBar from '../components/common/SearchBar';
import { CategoryBadge, DifficultyBadge } from '../components/common/Badge';
import EmptyState from '../components/common/EmptyState';
import ToolCard from '../components/tools/ToolCard';

export default function ToolsPage() {
  const {
    filteredTools,
    searchQuery,
    setSearchQuery,
    selectedCategories,
    toggleCategory,
    selectedDifficulties,
    toggleDifficulty,
    sortBy,
    setSortBy,
    clearFilters,
  } = useToolsContext();

  const [showFilters, setShowFilters] = useState(false);

  const hasActiveFilters = selectedCategories.length > 0 || selectedDifficulties.length > 0;

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="bg-gradient-to-br from-brand-50 to-blue-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">AI工具库</h1>
          <p className="text-gray-500">
            共收录 <span className="text-brand-600 font-semibold">{filteredTools.length}</span> 款AI工具
          </p>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="sticky top-16 z-30 bg-white/95 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="lg:w-80">
              <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                placeholder="搜索工具名称..."
              />
            </div>

            {/* Filter toggle - mobile */}
            <button
              className="lg:hidden flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 transition"
              onClick={() => setShowFilters(!showFilters)}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
              筛选 {hasActiveFilters && `(${selectedCategories.length + selectedDifficulties.length})`}
            </button>

            {/* Desktop filters */}
            <div className={`lg:flex flex-1 items-center gap-6 ${showFilters ? 'block' : 'hidden'}`}>
              {/* Categories */}
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs text-gray-400 hidden lg:inline">类别:</span>
                {Object.entries(CATEGORIES).map(([key, cat]) => (
                  <button
                    key={key}
                    onClick={() => toggleCategory(key)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition border ${
                      selectedCategories.includes(key)
                        ? 'bg-brand-600 text-white border-brand-600'
                        : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    {cat.icon} {cat.label}
                  </button>
                ))}
              </div>

              {/* Difficulties */}
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs text-gray-400 hidden lg:inline">难度:</span>
                {Object.entries(DIFFICULTIES).map(([key, diff]) => (
                  <button
                    key={key}
                    onClick={() => toggleDifficulty(key)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition border ${
                      selectedDifficulties.includes(key)
                        ? 'bg-brand-600 text-white border-brand-600'
                        : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    {diff.label}
                  </button>
                ))}
              </div>

              {/* Sort */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-400">排序:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="text-xs px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-gray-600 cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-500"
                >
                  <option value="popularity">热度优先</option>
                  <option value="name">名称排序</option>
                  <option value="date">最新发布</option>
                </select>
              </div>

              {/* Clear filters */}
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="text-xs text-brand-600 hover:text-brand-700 font-medium whitespace-nowrap"
                >
                  清除筛选
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Tool Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {filteredTools.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon="🔍"
            title="未找到匹配的工具"
            description="试试调整筛选条件或搜索关键词"
          />
        )}
      </div>
    </div>
  );
}
