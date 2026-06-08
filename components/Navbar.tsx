'use client';

import Link from 'next/link';
import { Rocket, Plus, Settings } from 'lucide-react';
import { CATEGORIES, type ActivityCategory } from '@/lib/types';

interface NavbarProps {
  activeCategory?: ActivityCategory | '全部';
  onCategoryChange?: (category: ActivityCategory | '全部') => void;
}

export default function Navbar({ activeCategory = '全部', onCategoryChange }: NavbarProps) {
  const allCategories: (ActivityCategory | '全部')[] = ['全部', ...CATEGORIES];

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/60 shadow-sm">
      {/* 顶部品牌栏 */}
      <div className="bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:shadow-blue-500/40 transition-shadow">
                <Rocket className="w-4.5 h-4.5 text-white" />
              </div>
              <span className="text-white font-bold text-lg tracking-tight">
                通义大模型<span className="text-cyan-400">生态赋能中心</span>
              </span>
            </Link>
            <div className="flex items-center gap-2">
              <Link
                href="/admin"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 text-sm transition-colors"
              >
                <Settings className="w-4 h-4" />
                <span className="hidden sm:inline">后台管理</span>
              </Link>
              <Link
                href="/create"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-sm font-medium hover:from-blue-600 hover:to-cyan-600 transition-all shadow-md shadow-blue-500/20 hover:shadow-blue-500/40"
              >
                <Plus className="w-4 h-4" />
                发布活动
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* 分类Tab栏 */}
      {onCategoryChange && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-1 overflow-x-auto py-2.5 -mb-px" aria-label="活动分类">
            {allCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => onCategoryChange(cat)}
                className={`whitespace-nowrap px-4 py-1.5 text-sm font-medium rounded-full transition-colors ${
                  activeCategory === cat
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-slate-600 hover:text-primary hover:bg-blue-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
