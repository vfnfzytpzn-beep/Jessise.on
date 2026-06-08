'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import ActivityForm from '@/components/ActivityForm';

export default function CreatePage() {
  return (
    <div className="min-h-screen bg-background grid-bg">
      {/* 顶部导航 */}
      <div className="bg-white border-b border-slate-200/60 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-14">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-primary transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              返回首页
            </Link>
            <span className="mx-4 text-slate-300">|</span>
            <span className="text-base font-semibold text-slate-800">发布新活动</span>
          </div>
        </div>
      </div>

      {/* 表单区域 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ActivityForm />
      </div>
    </div>
  );
}
