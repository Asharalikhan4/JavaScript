'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  FaCode,
  FaCheck,
  FaSearch,
  FaChevronDown,
  FaTimes,
  FaFolder,
  FaFolderOpen,
} from 'react-icons/fa';
import { DsaItem } from '@/lib/content';
import { GitHubSourceLink } from '@/components/GitHubSourceLink';

interface DsaClientProps {
  initialProblems: DsaItem[];
}

export const DsaClient: React.FC<DsaClientProps> = ({ initialProblems }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [completedIds, setCompletedIds] = useState<Record<string, boolean>>({});

  // Accordion state
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({
    Arrays: true,
  });
  const [expandedDifficulties, setExpandedDifficulties] = useState<Record<string, boolean>>({
    'Arrays::Easy': true,
    'Arrays::Medium': true,
  });

  // Load completed items from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('dsa_completed');
      if (stored) {
        setCompletedIds(JSON.parse(stored));
      }
    } catch {}
  }, []);

  const toggleComplete = (id: string) => {
    const next = { ...completedIds, [id]: !completedIds[id] };
    setCompletedIds(next);
    try {
      localStorage.setItem('dsa_completed', JSON.stringify(next));
    } catch {}
  };

  // Group by category
  const categories = Array.from(new Set(initialProblems.map((p) => p.category))).sort();

  // Helper to determine difficulties / subcategories for a given category
  const getDifficultiesForCategory = (category: string, problemsInCategory: DsaItem[]): string[] => {
    if (category === 'Arrays') {
      // Guaranteed Striver difficulties
      const standard = ['Easy', 'Medium', 'Hard'];
      const otherSubs = Array.from(
        new Set(problemsInCategory.map((p) => p.subCategory || 'Core'))
      ).filter((sub) => !standard.some((s) => s.toLowerCase() === sub.toLowerCase()));
      return [...standard, ...otherSubs];
    }

    const subs = Array.from(
      new Set(problemsInCategory.map((p) => p.subCategory || 'Core'))
    );

    const curriculumOrder: Record<string, number> = {
      easy: 1,
      medium: 2,
      hard: 3,
      'single linked list': 10,
      'doubly linked list': 11,
      'medium problems of linked list': 12,
      maths: 20,
      patterns: 21,
      'introduction to dp': 30,
      '1d dp': 31,
    };

    return subs.sort((a, b) => {
      const orderA = curriculumOrder[a.toLowerCase()] ?? 99;
      const orderB = curriculumOrder[b.toLowerCase()] ?? 99;
      if (orderA !== orderB) return orderA - orderB;
      return a.localeCompare(b);
    });
  };

  const toggleCategory = (category: string) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [category]: !prev[category],
    }));
  };

  const toggleDifficulty = (category: string, difficulty: string) => {
    const key = `${category}::${difficulty}`;
    setExpandedDifficulties((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleSelectCategory = (cat: string) => {
    setSelectedCategory(cat);
    if (cat !== 'ALL') {
      setExpandedCategories((prev) => ({
        ...prev,
        [cat]: true,
      }));
    }
  };

  // Search matching helper
  const isProblemMatchingSearch = (p: DsaItem, query: string) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      p.title.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      (p.subCategory && p.subCategory.toLowerCase().includes(q))
    );
  };

  const isSearching = searchQuery.trim() !== '';

  // Determine visible categories based on selected category tab
  const visibleCategories =
    selectedCategory === 'ALL'
      ? categories
      : categories.filter((c) => c === selectedCategory);

  // Overall stats
  const totalCompleted = Object.values(completedIds).filter(Boolean).length;
  const progressPercent =
    initialProblems.length > 0 ? Math.round((totalCompleted / initialProblems.length) * 100) : 0;

  // Check if all visible categories are currently expanded
  const allVisibleExpanded =
    visibleCategories.length > 0 &&
    visibleCategories.every((cat) => Boolean(expandedCategories[cat]));

  const toggleExpandAll = () => {
    const nextState = !allVisibleExpanded;
    const newCategories: Record<string, boolean> = { ...expandedCategories };
    const newDifficulties: Record<string, boolean> = { ...expandedDifficulties };

    for (const cat of visibleCategories) {
      newCategories[cat] = nextState;
      const probsInCat = initialProblems.filter((p) => p.category === cat);
      const diffs = getDifficultiesForCategory(cat, probsInCat);
      for (const d of diffs) {
        newDifficulties[`${cat}::${d}`] = nextState;
      }
    }

    setExpandedCategories(newCategories);
    setExpandedDifficulties(newDifficulties);
  };

  // Helper for badge styling
  const renderDifficultyBadge = (difficulty: string) => {
    const lower = difficulty.toLowerCase();
    if (lower === 'easy') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          Easy
        </span>
      );
    }
    if (lower === 'medium') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-semibold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
          Medium
        </span>
      );
    }
    if (lower === 'hard') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-semibold bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20">
          <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
          Hard
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-700">
        <span className="w-1.5 h-1.5 rounded-full bg-neutral-400" />
        {difficulty}
      </span>
    );
  };

  // Check if any matching problems exist across visible categories
  let totalMatchingProblems = 0;
  for (const cat of visibleCategories) {
    const catProbs = initialProblems.filter((p) => p.category === cat);
    for (const p of catProbs) {
      if (isProblemMatchingSearch(p, searchQuery)) {
        totalMatchingProblems++;
      }
    }
  }

  return (
    <div className="space-y-8">
      {/* Progress & Stat Bar */}
      <div className="p-6 rounded-2xl bg-white dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 space-y-4 shadow-sm transition-colors duration-200">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-neutral-900 dark:text-white">
              Striver A2Z DSA Sheet Progress
            </h2>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-0.5">
              Track completed problems in pure JavaScript with progressive complexity analysis.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400">
              {totalCompleted} / {initialProblems.length} Solved ({progressPercent}%)
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-neutral-100 dark:bg-neutral-950 h-2.5 rounded-full overflow-hidden border border-neutral-200 dark:border-neutral-800">
          <div
            className="bg-emerald-500 dark:bg-emerald-400 h-full rounded-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-3 border-t border-neutral-100 dark:border-neutral-800/80">
          <div className="relative w-full sm:w-80">
            <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 dark:text-neutral-500 w-3.5 h-3.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Striver problems..."
              className="w-full pl-9 pr-9 py-2 bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-xl text-xs text-neutral-900 dark:text-neutral-200 placeholder-neutral-400 dark:placeholder-neutral-500 focus:outline-none focus:border-neutral-400 dark:focus:border-neutral-600 transition"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 p-0.5"
                title="Clear search"
              >
                <FaTimes className="w-3 h-3" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto max-w-full text-xs">
            <button
              onClick={() => handleSelectCategory('ALL')}
              className={`px-3 py-1 rounded-lg transition font-medium ${
                selectedCategory === 'ALL'
                  ? 'bg-emerald-500 dark:bg-emerald-400 text-white dark:text-neutral-950 font-bold shadow-sm'
                  : 'text-neutral-600 hover:text-neutral-900 bg-neutral-100 dark:bg-neutral-950 dark:text-neutral-400 dark:hover:text-white border border-neutral-200 dark:border-transparent'
              }`}
            >
              All Topics
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleSelectCategory(cat)}
                className={`px-3 py-1 rounded-lg transition font-medium whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-emerald-500 dark:bg-emerald-400 text-white dark:text-neutral-950 font-bold shadow-sm'
                    : 'text-neutral-600 hover:text-neutral-900 bg-neutral-100 dark:bg-neutral-950 dark:text-neutral-400 dark:hover:text-white border border-neutral-200 dark:border-transparent'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Accordion Controls Bar */}
      <div className="flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400 px-1">
        <span>
          Showing{' '}
          <strong className="text-neutral-900 dark:text-neutral-200 font-mono">
            {isSearching ? totalMatchingProblems : initialProblems.length}
          </strong>{' '}
          problems in{' '}
          <strong className="text-neutral-900 dark:text-neutral-200 font-mono">
            {visibleCategories.length}
          </strong>{' '}
          {visibleCategories.length === 1 ? 'topic' : 'topics'}
        </span>

        {!isSearching && (
          <button
            onClick={toggleExpandAll}
            className="hover:text-neutral-900 dark:hover:text-neutral-200 font-medium transition underline-offset-4 hover:underline"
          >
            {allVisibleExpanded ? 'Collapse All' : 'Expand All'}
          </button>
        )}
      </div>

      {/* Categories & Difficulties Accordions */}
      {isSearching && totalMatchingProblems === 0 ? (
        <div className="p-12 text-center text-sm text-neutral-500 bg-white dark:bg-neutral-900/40 rounded-2xl border border-neutral-200 dark:border-neutral-800">
          <p>No matching DSA problems found for &quot;{searchQuery}&quot;.</p>
          <button
            onClick={() => setSearchQuery('')}
            className="mt-3 text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
          >
            Clear search filter
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {visibleCategories.map((category) => {
            const problemsInCat = initialProblems.filter((p) => p.category === category);
            const difficulties = getDifficultiesForCategory(category, problemsInCat);

            // Filter problems matching search in this category
            const matchingCatProblems = problemsInCat.filter((p) =>
              isProblemMatchingSearch(p, searchQuery)
            );

            // If searching and this category has no matches, skip it
            if (isSearching && matchingCatProblems.length === 0) {
              return null;
            }

            const completedInCat = problemsInCat.filter((p) => completedIds[p.id]).length;
            const isCatComplete = problemsInCat.length > 0 && completedInCat === problemsInCat.length;

            // When searching, auto-expand categories that contain matching problems
            const isCatOpen = isSearching ? true : Boolean(expandedCategories[category]);

            return (
              <div
                key={category}
                className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/40 overflow-hidden shadow-sm dark:shadow-md transition-colors duration-200"
              >
                {/* Level 1: Category Dropdown Header */}
                <button
                  type="button"
                  onClick={() => toggleCategory(category)}
                  aria-expanded={isCatOpen}
                  className="w-full px-5 py-4 flex items-center justify-between text-left transition hover:bg-neutral-50/80 dark:hover:bg-neutral-800/40 border-b border-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <FaChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 shrink-0 ${
                        isCatOpen
                          ? 'rotate-0 text-emerald-600 dark:text-emerald-400'
                          : '-rotate-90 text-neutral-400'
                      }`}
                    />
                    <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 shrink-0">
                      {isCatOpen ? (
                        <FaFolderOpen className="w-4 h-4" />
                      ) : (
                        <FaFolder className="w-4 h-4" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <h3 className="text-base font-bold text-neutral-900 dark:text-white truncate">
                          {category}
                        </h3>
                        <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 font-medium">
                          {problemsInCat.length} {problemsInCat.length === 1 ? 'problem' : 'problems'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                      {completedInCat} / {problemsInCat.length} Solved
                    </span>
                    {isCatComplete && (
                      <span className="w-5 h-5 rounded-full bg-emerald-500 text-white dark:text-neutral-950 flex items-center justify-center text-[10px] shadow-sm">
                        <FaCheck className="stroke-[3]" />
                      </span>
                    )}
                  </div>
                </button>

                {/* Level 2: Difficulties / Subcategories inside Category */}
                {isCatOpen && (
                  <div className="p-3 sm:p-4 space-y-3 bg-neutral-50/40 dark:bg-neutral-950/20 border-t border-neutral-100 dark:border-neutral-800/80">
                    {difficulties.map((diff) => {
                      const diffProblems = problemsInCat.filter((p) => {
                        const sub = p.subCategory || 'Core';
                        return sub.toLowerCase() === diff.toLowerCase();
                      });

                      const matchingDiffProblems = diffProblems.filter((p) =>
                        isProblemMatchingSearch(p, searchQuery)
                      );

                      // If searching and this difficulty has no matching problems, hide it
                      if (isSearching && matchingDiffProblems.length === 0) {
                        return null;
                      }

                      const diffKey = `${category}::${diff}`;
                      // When searching, auto-expand difficulties with matches
                      const isDiffOpen = isSearching
                        ? true
                        : Boolean(expandedDifficulties[diffKey]);

                      const completedInDiff = diffProblems.filter((p) => completedIds[p.id]).length;
                      const isDiffComplete =
                        diffProblems.length > 0 && completedInDiff === diffProblems.length;

                      return (
                        <div
                          key={diffKey}
                          className="rounded-xl border border-neutral-200/90 dark:border-neutral-800/90 bg-white dark:bg-neutral-900/60 overflow-hidden shadow-xs transition-colors duration-200"
                        >
                          {/* Difficulty Dropdown Header */}
                          <button
                            type="button"
                            onClick={() => toggleDifficulty(category, diff)}
                            aria-expanded={isDiffOpen}
                            className="w-full px-4 py-3 flex items-center justify-between text-left transition hover:bg-neutral-50 dark:hover:bg-neutral-800/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <FaChevronDown
                                className={`w-3 h-3 transition-transform duration-200 shrink-0 ${
                                  isDiffOpen
                                    ? 'rotate-0 text-emerald-600 dark:text-emerald-400'
                                    : '-rotate-90 text-neutral-400'
                              }`}
                              />
                              <div className="flex items-center gap-2 flex-wrap">
                                {renderDifficultyBadge(diff)}
                                <span className="text-xs text-neutral-500 dark:text-neutral-400 font-mono">
                                  ({diffProblems.length}{' '}
                                  {diffProblems.length === 1 ? 'question' : 'questions'})
                                </span>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              {diffProblems.length > 0 ? (
                                <>
                                  <span className="text-xs font-mono text-neutral-600 dark:text-neutral-400">
                                    {completedInDiff} / {diffProblems.length} Solved
                                  </span>
                                  {isDiffComplete && (
                                    <span className="w-4 h-4 rounded-full bg-emerald-500 text-white dark:text-neutral-950 flex items-center justify-center text-[9px] shadow-xs">
                                      <FaCheck className="stroke-[3]" />
                                    </span>
                                  )}
                                </>
                              ) : (
                                <span className="text-xs text-neutral-400 dark:text-neutral-500 italic">
                                  Coming Soon
                                </span>
                              )}
                            </div>
                          </button>

                          {/* Level 3: Questions List inside Difficulty Dropdown */}
                          {isDiffOpen && (
                            <div className="border-t border-neutral-100 dark:border-neutral-800/80">
                              {diffProblems.length === 0 ? (
                                <div className="p-6 text-center text-xs text-neutral-500 dark:text-neutral-400 bg-neutral-50/50 dark:bg-neutral-950/20 space-y-1">
                                  <p className="font-medium text-neutral-600 dark:text-neutral-300">
                                    No problems added yet for {diff} difficulty.
                                  </p>
                                  <p className="text-[11px] text-neutral-400 dark:text-neutral-500">
                                    Questions added in this section will automatically appear here.
                                  </p>
                                </div>
                              ) : (
                                <div className="divide-y divide-neutral-100 dark:divide-neutral-800/70">
                                  {matchingDiffProblems.map((prob) => {
                                    const isDone = Boolean(completedIds[prob.id]);
                                    return (
                                      <div
                                        key={prob.id}
                                        className={`p-3.5 sm:p-4 flex items-center justify-between gap-3 sm:gap-4 transition ${
                                          isDone
                                            ? 'bg-emerald-50/60 dark:bg-emerald-950/15'
                                            : 'hover:bg-neutral-50 dark:hover:bg-neutral-800/30'
                                        }`}
                                      >
                                        <div className="flex items-center gap-3 min-w-0">
                                          <button
                                            type="button"
                                            onClick={() => toggleComplete(prob.id)}
                                            title={isDone ? 'Mark as incomplete' : 'Mark as solved'}
                                            className={`w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 transition ${
                                              isDone
                                                ? 'bg-emerald-500 border-emerald-400 text-white dark:text-neutral-950 shadow-sm'
                                                : 'border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-950 text-transparent hover:border-neutral-400 dark:hover:border-neutral-500'
                                            }`}
                                          >
                                            <FaCheck className="w-3 h-3 stroke-[3]" />
                                          </button>

                                          <div className="min-w-0">
                                            <div className="flex items-center gap-2">
                                              <Link
                                                href={`/dsa/${prob.slug}`}
                                                className={`text-sm font-semibold truncate hover:text-amber-600 dark:hover:text-amber-400 transition ${
                                                  isDone
                                                    ? 'text-neutral-400 dark:text-neutral-500 line-through'
                                                    : 'text-neutral-900 dark:text-neutral-100'
                                                }`}
                                              >
                                                {prob.title}
                                              </Link>
                                            </div>
                                            <div className="flex items-center gap-2 text-[11px] text-neutral-500 font-mono mt-0.5">
                                              <span className="text-emerald-600 dark:text-emerald-400/90 font-medium">
                                                {prob.category}
                                              </span>
                                              {prob.subCategory && (
                                                <>
                                                  <span>/</span>
                                                  <span>{prob.subCategory}</span>
                                                </>
                                              )}
                                            </div>
                                          </div>
                                        </div>

                                        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
                                          <Link
                                            href={`/dsa/${prob.slug}`}
                                            className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 transition whitespace-nowrap"
                                          >
                                            View Solution →
                                          </Link>
                                          <GitHubSourceLink
                                            url={prob.githubUrl}
                                            label="Code"
                                          />
                                        </div>
                                      </div>
                                    );
                                  })}
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
