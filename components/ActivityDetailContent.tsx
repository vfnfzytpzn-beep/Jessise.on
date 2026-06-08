'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft, Calendar, MapPin, Users, Wifi, Tag,
  Clock, User, Share2, Trash2, Edit3
} from 'lucide-react';
import { getActivityById, deleteActivity } from '@/lib/storage';
import { type Activity, STATUS_MAP, CATEGORY_COLORS } from '@/lib/types';

export default function ActivityDetailContent() {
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

  const handleDelete = () => {
    if (!activity) return;
    if (confirm('确定要删除此活动吗？此操作不可撤销。')) {
      deleteActivity(activity.id);
      router.push('/');
    }
  };

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '待定';
    const d = new Date(dateStr);
    const weekdays = ['日', '一', '二', '三', '四', '五', '六'];
    return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日（周${weekdays[d.getDay()]}） ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  };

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

  const statusInfo = STATUS_MAP[activity.status];
  const gradientColor = CATEGORY_COLORS[activity.category];

  return (
    <div className="min-h-screen bg-background grid-bg">
      {/* 顶部导航 */}
      <div className="bg-white border-b border-slate-200/60 shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-primary transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              返回首页
            </Link>
            <div className="flex items-center gap-2">
              <Link
                href={`/activity/${activity.id}/edit/`}
                className="p-2 text-slate-400 hover:text-primary hover:bg-blue-50 rounded-lg transition-colors"
                title="编辑活动"
              >
                <Edit3 className="w-4 h-4" />
              </Link>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  alert('链接已复制到剪贴板');
                }}
                className="p-2 text-slate-400 hover:text-primary hover:bg-blue-50 rounded-lg transition-colors"
                title="分享"
              >
                <Share2 className="w-4 h-4" />
              </button>
              <button
                onClick={handleDelete}
                className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                title="删除"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 封面 */}
        <div className="rounded-2xl overflow-hidden mb-8 shadow-lg animate-slide-up">
          <div className="relative aspect-[21/9]">
            {activity.coverImage ? (
              <img src={activity.coverImage} alt={activity.title} className="w-full h-full object-cover" />
            ) : (
              <div className={`w-full h-full bg-gradient-to-br ${gradientColor} flex items-center justify-center`}>
                <div className="text-center text-white">
                  <div className="text-6xl font-bold mb-2 drop-shadow-lg">{activity.category.slice(0, 2)}</div>
                  <div className="text-xl font-medium opacity-80">{activity.category}</div>
                </div>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            {/* 封面上的标题 */}
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
              <div className="flex items-center gap-2 mb-3">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusInfo.color}`}>
                  {statusInfo.label}
                </span>
                {activity.isOnline && (
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/90 text-white flex items-center gap-1">
                    <Wifi className="w-3 h-3" />
                    线上
                  </span>
                )}
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/90 text-primary backdrop-blur-sm">
                  {activity.price === 0 ? '免费' : `¥${activity.price}`}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white drop-shadow-lg">
                {activity.title}
              </h1>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 左侧主内容 */}
          <div className="lg:col-span-2 space-y-8">
            {/* 基本信息 */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200/60 animate-fade-in">
              <h2 className="text-lg font-bold text-slate-800 mb-4">活动信息</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-slate-700">开始时间</p>
                    <p className="text-sm text-slate-500">{formatDate(activity.startTime)}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-slate-700">结束时间</p>
                    <p className="text-sm text-slate-500">{formatDate(activity.endTime)}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-slate-700">活动地点</p>
                    <p className="text-sm text-slate-500">{activity.location}</p>
                    {activity.isOnline && activity.onlineUrl && (
                      <a
                        href={activity.onlineUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-cyan-600 hover:underline mt-1 inline-block"
                      >
                        点击进入线上会场 →
                      </a>
                    )}
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Users className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-slate-700">参与人数</p>
                    <p className="text-sm text-slate-500">
                      {activity.currentParticipants} / {activity.maxParticipants} 人
                    </p>
                    <div className="w-48 h-2 bg-slate-100 rounded-full mt-2 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full transition-all"
                        style={{ width: `${Math.min(100, (activity.currentParticipants / activity.maxParticipants) * 100)}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 活动详情 */}
            {activity.detail && (
              <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200/60 animate-fade-in">
                <h2 className="text-lg font-bold text-slate-800 mb-4">活动详情</h2>
                <div className="prose prose-sm max-w-none text-slate-600 leading-relaxed whitespace-pre-line">
                  {activity.detail}
                </div>
              </div>
            )}

            {/* 活动议程 */}
            {activity.agenda.length > 0 && (
              <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200/60 animate-fade-in">
                <h2 className="text-lg font-bold text-slate-800 mb-4">活动议程</h2>
                <div className="relative">
                  {/* 时间线 */}
                  <div className="absolute left-[15px] top-2 bottom-2 w-0.5 bg-gradient-to-b from-blue-500 to-cyan-400" />
                  <div className="space-y-4">
                    {activity.agenda.map((item, i) => (
                      <div key={i} className="flex items-start gap-4 pl-1">
                        <div className="w-[30px] flex-shrink-0 flex justify-center">
                          <div className="w-3 h-3 rounded-full bg-primary border-2 border-white shadow-sm mt-1.5 relative z-10" />
                        </div>
                        <div className="flex-1 pb-1">
                          <div className="flex items-center gap-3 mb-1">
                            <span className="text-xs font-semibold text-primary bg-blue-50 px-2 py-0.5 rounded">
                              {item.time}
                            </span>
                            {item.speaker && (
                              <span className="text-xs text-slate-400">{item.speaker}</span>
                            )}
                          </div>
                          <p className="text-sm font-medium text-slate-700">{item.title}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 右侧边栏 */}
          <div className="space-y-6">
            {/* 嘉宾 */}
            {activity.speakers.length > 0 && (
              <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200/60 animate-fade-in">
                <h3 className="text-base font-bold text-slate-800 mb-4">演讲嘉宾</h3>
                <div className="space-y-4">
                  {activity.speakers.map((speaker, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                        {speaker.name ? speaker.name[0] : '?'}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-700">{speaker.name}</p>
                        <p className="text-xs text-slate-400">{speaker.title}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 标签 */}
            {activity.tags.length > 0 && (
              <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200/60 animate-fade-in">
                <h3 className="text-base font-bold text-slate-800 mb-3">活动标签</h3>
                <div className="flex flex-wrap gap-2">
                  {activity.tags.map((tag) => (
                    <span key={tag} className="inline-flex items-center gap-1 px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-medium">
                      <Tag className="w-3 h-3" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* 主办方 */}
            {activity.organizers && (
              <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200/60 animate-fade-in">
                <h3 className="text-base font-bold text-slate-800 mb-3">主办方</h3>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center flex-shrink-0">
                    <User className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-sm text-slate-700 font-medium">{activity.organizers}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
