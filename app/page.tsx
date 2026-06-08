'use client';

import { useState, useEffect } from 'react';
import { Search, Sparkles } from 'lucide-react';
import Navbar from '@/components/Navbar';
import ActivityCard from '@/components/ActivityCard';
import { getActivities } from '@/lib/storage';
import { type Activity, type ActivityCategory } from '@/lib/types';

export default function Home() {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [activeCategory, setActiveCategory] = useState<ActivityCategory | '全部'>('全部');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setActivities(getActivities());
  }, []);

  const filteredActivities = activities.filter((a) => {
    const matchCategory = activeCategory === '全部' || a.category === activeCategory;
    const matchSearch = !searchQuery ||
      a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchCategory && matchSearch;
  });

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar activeCategory={activeCategory} onCategoryChange={setActiveCategory} />

      {/* Hero Banner */}
      <section className="hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white/20 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-400/20 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm text-cyan-300 text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              通义大模型生态赋能中心
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold text-white mb-4 tracking-tight">
              发现精彩活动
            </h1>
            <p className="text-lg text-blue-200/80 max-w-2xl mx-auto mb-8">
              探索通义大模型生态活动，连接开发者、企业与行业专家，共同推动AI生态发展
            </p>
            {/* 搜索栏 */}
            <div className="max-w-xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="搜索活动名称、标签..."
                  className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white/95 backdrop-blur-sm text-slate-800 placeholder:text-slate-400 focus:ring-2 focus:ring-cyan-400/50 outline-none shadow-xl shadow-black/10 text-sm"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 活动列表 */}
      <main className="flex-1 grid-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          {/* 结果统计 */}
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-slate-500">
              共找到 <span className="font-semibold text-primary">{filteredActivities.length}</span> 个活动
              {activeCategory !== '全部' && (
                <span> · {activeCategory}</span>
              )}
            </p>
          </div>

          {filteredActivities.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filteredActivities.map((activity, i) => (
                <div key={activity.id} className="animate-fade-in" style={{ animationDelay: `${i * 60}ms` }}>
                  <ActivityCard activity={activity} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-slate-100 flex items-center justify-center">
                <Search className="w-8 h-8 text-slate-400" />
              </div>
              <h3 className="text-lg font-semibold text-slate-600 mb-2">暂无活动</h3>
              <p className="text-sm text-slate-400 mb-6">
                {searchQuery ? '未找到匹配的活动，换个关键词试试' : '该分类暂无活动，去看看其他分类'}
              </p>
            </div>
          )}
        </div>
      </main>

      {/* 页脚 */}
      <footer className="bg-dark text-white/60 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm">© 2026 通义大模型生态赋能中心 · 活动资讯平台</p>
        </div>
      </footer>
    </div>
  );
}
