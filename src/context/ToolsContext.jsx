import { createContext, useContext, useState, useMemo, useCallback } from 'react';
import toolsData from '../data/tools.json';
import learningPathsData from '../data/learningPaths.json';

const ToolsContext = createContext(null);

export function ToolsProvider({ children }) {
  const [tools] = useState(toolsData);
  const [learningPaths] = useState(learningPathsData);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedDifficulties, setSelectedDifficulties] = useState([]);
  const [sortBy, setSortBy] = useState('popularity');

  const filteredTools = useMemo(() => {
    let result = [...tools];

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (t) =>
          t.name.toLowerCase().includes(query) ||
          t.shortDescription.toLowerCase().includes(query) ||
          t.tags.some((tag) => tag.toLowerCase().includes(query)) ||
          t.vendor.toLowerCase().includes(query)
      );
    }

    if (selectedCategories.length > 0) {
      result = result.filter((t) => selectedCategories.includes(t.category));
    }

    if (selectedDifficulties.length > 0) {
      result = result.filter((t) => selectedDifficulties.includes(t.difficulty));
    }

    result.sort((a, b) => {
      if (sortBy === 'popularity') return b.popularity - a.popularity;
      if (sortBy === 'name') return a.name.localeCompare(b.name, 'zh');
      if (sortBy === 'date') return new Date(b.releaseDate) - new Date(a.releaseDate);
      return 0;
    });

    return result;
  }, [tools, searchQuery, selectedCategories, selectedDifficulties, sortBy]);

  const toolMap = useMemo(() => {
    const map = {};
    tools.forEach((t) => {
      map[t.id] = t;
    });
    return map;
  }, [tools]);

  const toggleCategory = useCallback((category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  }, []);

  const toggleDifficulty = useCallback((difficulty) => {
    setSelectedDifficulties((prev) =>
      prev.includes(difficulty)
        ? prev.filter((d) => d !== difficulty)
        : [...prev, difficulty]
    );
  }, []);

  const clearFilters = useCallback(() => {
    setSelectedCategories([]);
    setSelectedDifficulties([]);
    setSearchQuery('');
    setSortBy('popularity');
  }, []);

  const value = {
    tools,
    learningPaths,
    filteredTools,
    toolMap,
    searchQuery,
    setSearchQuery,
    selectedCategories,
    setSelectedCategories,
    selectedDifficulties,
    setSelectedDifficulties,
    sortBy,
    setSortBy,
    toggleCategory,
    toggleDifficulty,
    clearFilters,
  };

  return <ToolsContext.Provider value={value}>{children}</ToolsContext.Provider>;
}

export function useToolsContext() {
  const ctx = useContext(ToolsContext);
  if (!ctx) throw new Error('useToolsContext must be used within ToolsProvider');
  return ctx;
}
