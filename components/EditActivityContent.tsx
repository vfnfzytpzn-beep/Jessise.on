'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import ActivityForm from '@/components/ActivityForm';
import { getActivityById } from '@/lib/storage';
import { type Activity } from '@/lib/types';

export default function EditActivityContent() {
  const params = useParams();
  const router = useRouter();
  const [activity, setActivity] = useState<Activity | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const id = params.id as string;
    const found = getActivityById(id);
    setActivity(found || null);
    setLoading(false);
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-3 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!activity) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-slate-500">
        <h2 className="text-2xl font-bold mb-2">活动未找到</h2>
        <p className="text-sm mb-6">该活动可能已被删除或不存在</p>
        <Link href="/" className="text-primary hover:underline text-sm font-medium">
          返回首页
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background grid-bg">
      {/* 顶部导航 */}
      <div className="bg-white border-b border-slate-200/60 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-14">
            <Link
              href={`/activity/${activity.id}/`}
              className="inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-primary transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              返回详情
            </Link>
            <span className="mx-4 text-slate-300">|</span>
            <span className="text-base font-semibold text-slate-800">编辑活动</span>
            <span className="ml-2 text-sm text-slate-400 truncate max-w-xs">{activity.title}</span>
          </div>
        </div>
      </div>

      {/* 表单区域 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ActivityForm initialData={activity} />
      </div>
    </div>
  );
}
