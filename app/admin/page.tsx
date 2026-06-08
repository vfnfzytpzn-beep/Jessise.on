'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowLeft, Plus, Edit3, Trash2, Search,
  Calendar, MapPin, Users, Eye, Wifi, Settings
} from 'lucide-react';
import { getActivities, deleteActivity } from '@/lib/storage';
import { type Activity, STATUS_MAP, CATEGORY_COLORS } from '@/lib/types';

export default function AdminPage() {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  useEffect(() => {
    setActivities(getActivities());
  }, []);

  const refreshList = () => {
    setActivities(getActivities());
  };

  const handleDelete = (id: string) => {
    deleteActivity(id);
    setDeleteConfirmId(null);
    refreshList();
  };

  const filteredActivities = activities.filter((a) => {
    const matchStatus = filterStatus === 'all' || a.status === filterStatus;
    const matchSearch = !searchQuery ||
      a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.organizers.toLowerCase().includes(searchQuery.toLowerCase());
    return matchStatus && matchSearch;
  });

  const stats = {
    total: activities.length,
    upcoming: activities.filter((a) => a.status === 'upcoming').length,
    ongoing: activities.filter((a) => a.status === 'ongoing').length,
    ended: activities.filter((a) => a.status === 'ended').length,
  };

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '-';
    const d = new Date(dateStr);
    return `${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-background grid-bg">
      {/* 顶部导航 */}
      <div className="bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-3">
              <Settings className="w-5 h-5 text-cyan-400" />
              <span className="text-white font-bold text-lg">后台管理</span>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                前台首页
              </Link>
              <Link
                href="/create"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-sm font-medium hover:from-blue-600 hover:to-cyan-600 transition-all shadow-md shadow-blue-500/20"
              >
                <Plus className="w-4 h-4" />
                发布活动
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 统计卡片 */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200/60">
            <p className="text-sm text-slate-500 mb-1">活动总数</p>
            <p className="text-3xl font-bold text-slate-800">{stats.total}</p>
          </div>
          <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200/60">
            <p className="text-sm text-amber-600 mb-1">即将开始</p>
            <p className="text-3xl font-bold text-amber-600">{stats.upcoming}</p>
          </div>
          <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200/60">
            <p className="text-sm text-green-600 mb-1">进行中</p>
            <p className="text-3xl font-bold text-green-600">{stats.ongoing}</p>
          </div>
          <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200/60">
            <p className="text-sm text-slate-400 mb-1">已结束</p>
            <p className="text-3xl font-bold text-slate-400">{stats.ended}</p>
          </div>
        </div>

        {/* 筛选栏 */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200/60 mb-6">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="搜索活动名称、描述、主办方..."
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm"
              />
            </div>
            <div className="flex items-center gap-1.5">
              {[
                { key: 'all', label: '全部' },
                { key: 'upcoming', label: '即将开始' },
                { key: 'ongoing', label: '进行中' },
                { key: 'ended', label: '已结束' },
              ].map((s) => (
                <button
                  key={s.key}
                  onClick={() => setFilterStatus(s.key)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                    filterStatus === s.key
                      ? 'bg-primary text-white shadow-sm'
                      : 'text-slate-500 hover:bg-slate-100'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 活动列表 */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200/60 overflow-hidden">
          {/* 表头 */}
          <div className="hidden sm:grid sm:grid-cols-12 gap-4 px-6 py-3 bg-slate-50 border-b border-slate-200/60 text-xs font-semibold text-slate-500 uppercase tracking-wider">
            <div className="col-span-4">活动信息</div>
            <div className="col-span-2">时间</div>
            <div className="col-span-2">地点</div>
            <div className="col-span-1">状态</div>
            <div className="col-span-1">人数</div>
            <div className="col-span-2 text-right">操作</div>
          </div>

          {filteredActivities.length === 0 ? (
            <div className="text-center py-16 text-slate-400">
              <Search className="w-10 h-10 mx-auto mb-3 opacity-50" />
              <p className="font-medium">暂无活动</p>
              <p className="text-sm mt-1">
                {searchQuery || filterStatus !== 'all' ? '没有匹配的活动，试试其他条件' : '点击上方按钮发布新活动'}
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {filteredActivities.map((activity) => {
                const statusInfo = STATUS_MAP[activity.status];
                const gradientColor = CATEGORY_COLORS[activity.category];

                return (
                  <div key={activity.id} className="group hover:bg-blue-50/30 transition-colors">
                    {/* 移动端布局 */}
                    <div className="sm:hidden p-4 space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${gradientColor} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
                            {activity.category.slice(0, 2)}
                          </div>
                          <div className="min-w-0">
                            <p className="font-semibold text-slate-800 text-sm truncate">{activity.title}</p>
                            <p className="text-xs text-slate-400">{activity.category} · {activity.organizers || '未设置'}</p>
                          </div>
                        </div>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-semibold flex-shrink-0 ${statusInfo.color}`}>
                          {statusInfo.label}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-slate-400">
                        <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{formatDate(activity.startTime)}</span>
                        <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{activity.isOnline ? '线上' : '线下'}</span>
                        <span className="flex items-center gap-1"><Users className="w-3 h-3" />{activity.currentParticipants}/{activity.maxParticipants}</span>
                      </div>
                      <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                        <Link
                          href={`/activity/${activity.id}/`}
                          className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          查看
                        </Link>
                        <Link
                          href={`/activity/${activity.id}/edit/`}
                          className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium text-primary bg-blue-50 hover:bg-blue-100 transition-colors"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          编辑
                        </Link>
                        {deleteConfirmId === activity.id ? (
                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={() => handleDelete(activity.id)}
                              className="px-3 py-1.5 rounded-lg text-xs font-medium bg-red-500 text-white hover:bg-red-600 transition-colors"
                            >
                              确认删除
                            </button>
                            <button
                              onClick={() => setDeleteConfirmId(null)}
                              className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-500 bg-slate-100 hover:bg-slate-200 transition-colors"
                            >
                              取消
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => setDeleteConfirmId(activity.id)}
                            className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium text-red-500 bg-red-50 hover:bg-red-100 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            删除
                          </button>
                        )}
                      </div>
                    </div>

                    {/* 桌面端布局 */}
                    <div className="hidden sm:grid sm:grid-cols-12 gap-4 px-6 py-4 items-center">
                      <div className="col-span-4 flex items-center gap-3 min-w-0">
                        <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${gradientColor} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
                          {activity.category.slice(0, 2)}
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-slate-800 text-sm truncate">{activity.title}</p>
                          <p className="text-xs text-slate-400 truncate">
                            {activity.category}
                            {activity.isOnline && <span className="ml-1 text-blue-500">· 线上</span>}
                            {activity.price === 0 && <span className="ml-1 text-green-500">· 免费</span>}
                          </p>
                        </div>
                      </div>
                      <div className="col-span-2 text-sm text-slate-500">
                        {formatDate(activity.startTime)}
                      </div>
                      <div className="col-span-2 text-sm text-slate-500 truncate">
                        {activity.location || '-'}
                      </div>
                      <div className="col-span-1">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${statusInfo.color}`}>
                          {statusInfo.label}
                        </span>
                      </div>
                      <div className="col-span-1 text-sm text-slate-500">
                        {activity.currentParticipants}/{activity.maxParticipants}
                      </div>
                      <div className="col-span-2 flex items-center justify-end gap-2">
                        <Link
                          href={`/activity/${activity.id}/`}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
                          title="查看详情"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </Link>
                        <Link
                          href={`/activity/${activity.id}/edit/`}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-primary bg-blue-50 hover:bg-blue-100 transition-colors"
                          title="编辑活动"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </Link>
                        {deleteConfirmId === activity.id ? (
                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={() => handleDelete(activity.id)}
                              className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-red-500 text-white hover:bg-red-600 transition-colors"
                            >
                              确认
                            </button>
                            <button
                              onClick={() => setDeleteConfirmId(null)}
                              className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-500 bg-slate-100 hover:bg-slate-200 transition-colors"
                            >
                              取消
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => setDeleteConfirmId(activity.id)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-red-500 bg-red-50 hover:bg-red-100 transition-colors"
                            title="删除活动"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* 底部统计 */}
          {filteredActivities.length > 0 && (
            <div className="px-6 py-3 bg-slate-50 border-t border-slate-200/60 text-xs text-slate-400">
              显示 {filteredActivities.length} 条，共 {activities.length} 条记录
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
