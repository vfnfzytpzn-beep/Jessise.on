'use client';

import Link from 'next/link';
import { Calendar, MapPin, Users, Wifi } from 'lucide-react';
import { Activity, STATUS_MAP, CATEGORY_COLORS } from '@/lib/types';

interface ActivityCardProps {
  activity: Activity;
}

export default function ActivityCard({ activity }: ActivityCardProps) {
  const statusInfo = STATUS_MAP[activity.status];
  const gradientColor = CATEGORY_COLORS[activity.category];

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return `${d.getMonth() + 1}月${d.getDate()}日 ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  };

  return (
    <Link href={`/activity/${activity.id}/`} className="block group">
      <article className="card-hover bg-white rounded-xl overflow-hidden border border-slate-200/60 shadow-sm">
        {/* 封面区域 */}
        <div className="relative aspect-[16/9] overflow-hidden">
          {activity.coverImage ? (
            <img
              src={activity.coverImage}
              alt={activity.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className={`w-full h-full bg-gradient-to-br ${gradientColor} flex items-center justify-center`}>
              <div className="text-center text-white/90">
                <div className="text-4xl font-bold mb-1 drop-shadow-lg">
                  {activity.category.slice(0, 2)}
                </div>
                <div className="text-sm font-medium opacity-80">{activity.category}</div>
              </div>
            </div>
          )}

          {/* 状态标签 */}
          <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold ${statusInfo.color}`}>
            {statusInfo.label}
          </span>

          {/* 线上标签 */}
          {activity.isOnline && (
            <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-500/90 text-white flex items-center gap-1">
              <Wifi className="w-3 h-3" />
              线上
            </span>
          )}

          {/* 价格标签 */}
          <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full text-xs font-bold bg-white/90 text-primary shadow-sm backdrop-blur-sm">
            {activity.price === 0 ? '免费' : `¥${activity.price}`}
          </span>
        </div>

        {/* 内容区域 */}
        <div className="p-4">
          <h3 className="text-base font-bold text-slate-800 group-hover:text-primary transition-colors line-clamp-2 mb-2">
            {activity.title}
          </h3>

          <p className="text-sm text-slate-500 line-clamp-2 mb-3">
            {activity.description}
          </p>

          <div className="flex flex-col gap-1.5 text-xs text-slate-400">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 flex-shrink-0" />
              <span>{formatDate(activity.startTime)}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
              <span className="truncate">{activity.location}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 flex-shrink-0" />
              <span>{activity.currentParticipants}/{activity.maxParticipants}人</span>
            </div>
          </div>

          {/* 标签 */}
          {activity.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-slate-100">
              {activity.tags.slice(0, 3).map((tag) => (
                <span key={tag} className="px-2 py-0.5 rounded text-xs bg-blue-50 text-blue-600 font-medium">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </article>
    </Link>
  );
}
