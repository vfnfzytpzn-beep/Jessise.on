'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import {
  Upload, Plus, Trash2, Image as ImageIcon,
  ChevronRight, ChevronLeft, Check,
  Calendar, MapPin, Users, Tag, FileText, Mic
} from 'lucide-react';
import { Activity, CATEGORIES, type ActivityCategory, type AgendaItem, type Speaker, createEmptyActivity } from '@/lib/types';
import { saveActivity } from '@/lib/storage';

type FormStep = 'basic' | 'detail' | 'speakers';

const STEPS: { key: FormStep; label: string; icon: React.ReactNode }[] = [
  { key: 'basic', label: '基本信息', icon: <FileText className="w-4 h-4" /> },
  { key: 'detail', label: '活动详情', icon: <Calendar className="w-4 h-4" /> },
  { key: 'speakers', label: '嘉宾与议程', icon: <Mic className="w-4 h-4" /> },
];

interface ActivityFormProps {
  initialData?: Activity;
}

export default function ActivityForm({ initialData }: ActivityFormProps) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [currentStep, setCurrentStep] = useState<FormStep>('basic');
  const [activity, setActivity] = useState<Activity>(initialData ? { ...initialData } : createEmptyActivity());
  const [tagInput, setTagInput] = useState('');
  const isEditing = !!initialData?.id;

  const update = (field: keyof Activity, value: unknown) => {
    setActivity((prev) => ({ ...prev, [field]: value }));
  };

  const handleCoverUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      update('coverImage', ev.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const addTag = () => {
    const tag = tagInput.trim();
    if (tag && !activity.tags.includes(tag)) {
      update('tags', [...activity.tags, tag]);
      setTagInput('');
    }
  };

  const removeTag = (tag: string) => {
    update('tags', activity.tags.filter((t) => t !== tag));
  };

  const addSpeaker = () => {
    update('speakers', [...activity.speakers, { name: '', title: '' }]);
  };

  const updateSpeaker = (index: number, field: keyof Speaker, value: string) => {
    const speakers = [...activity.speakers];
    speakers[index] = { ...speakers[index], [field]: value };
    update('speakers', speakers);
  };

  const removeSpeaker = (index: number) => {
    update('speakers', activity.speakers.filter((_, i) => i !== index));
  };

  const addAgendaItem = () => {
    update('agenda', [...activity.agenda, { time: '', title: '', speaker: '' }]);
  };

  const updateAgendaItem = (index: number, field: keyof AgendaItem, value: string) => {
    const agenda = [...activity.agenda];
    agenda[index] = { ...agenda[index], [field]: value };
    update('agenda', agenda);
  };

  const removeAgendaItem = (index: number) => {
    update('agenda', activity.agenda.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    if (!activity.title.trim()) {
      alert('请填写活动标题');
      return;
    }
    saveActivity(activity);
    if (isEditing) {
      router.push(`/activity/${activity.id}/`);
    } else {
      router.push('/');
    }
  };

  const stepIndex = STEPS.findIndex((s) => s.key === currentStep);

  return (
    <div className="max-w-3xl mx-auto">
      {/* 步骤指示器 */}
      <div className="flex items-center justify-center mb-8">
        {STEPS.map((step, i) => (
          <div key={step.key} className="flex items-center">
            <button
              onClick={() => setCurrentStep(step.key)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                i === stepIndex
                  ? 'bg-primary text-white shadow-md'
                  : i < stepIndex
                  ? 'bg-green-100 text-green-700'
                  : 'bg-slate-100 text-slate-400'
              }`}
            >
              {i < stepIndex ? <Check className="w-4 h-4" /> : step.icon}
              {step.label}
            </button>
            {i < STEPS.length - 1 && (
              <ChevronRight className="w-5 h-5 text-slate-300 mx-2" />
            )}
          </div>
        ))}
      </div>

      {/* 表单内容 */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200/60 p-6 sm:p-8">
        {/* 步骤1：基本信息 */}
        {currentStep === 'basic' && (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-xl font-bold text-slate-800 mb-6">基本信息</h2>

            {/* 封面上传 */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">活动封面</label>
              <div
                onClick={() => fileInputRef.current?.click()}
                className="relative cursor-pointer border-2 border-dashed border-slate-300 rounded-xl overflow-hidden hover:border-primary transition-colors"
              >
                {activity.coverImage ? (
                  <div className="aspect-[16/9] relative">
                    <img src={activity.coverImage} alt="封面预览" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/30 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="text-white font-medium">点击更换封面</span>
                    </div>
                  </div>
                ) : (
                  <div className="aspect-[16/9] flex flex-col items-center justify-center text-slate-400 hover:text-primary transition-colors">
                    <ImageIcon className="w-12 h-12 mb-2" />
                    <span className="text-sm font-medium">点击上传活动封面</span>
                    <span className="text-xs mt-1">支持 JPG、PNG 格式</span>
                  </div>
                )}
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleCoverUpload}
                className="hidden"
              />
            </div>

            {/* 活动标题 */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                活动标题 <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={activity.title}
                onChange={(e) => update('title', e.target.value)}
                placeholder="请输入活动标题"
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
              />
            </div>

            {/* 活动简介 */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">活动简介</label>
              <textarea
                value={activity.description}
                onChange={(e) => update('description', e.target.value)}
                placeholder="简短描述活动亮点（将显示在卡片上）"
                rows={3}
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm resize-none"
              />
            </div>

            {/* 分类与状态 */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">活动分类</label>
                <select
                  value={activity.category}
                  onChange={(e) => update('category', e.target.value as ActivityCategory)}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm bg-white"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">活动状态</label>
                <select
                  value={activity.status}
                  onChange={(e) => update('status', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm bg-white"
                >
                  <option value="upcoming">即将开始</option>
                  <option value="ongoing">进行中</option>
                  <option value="ended">已结束</option>
                </select>
              </div>
            </div>

            {/* 时间 */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">开始时间</label>
                <input
                  type="datetime-local"
                  value={activity.startTime}
                  onChange={(e) => update('startTime', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">结束时间</label>
                <input
                  type="datetime-local"
                  value={activity.endTime}
                  onChange={(e) => update('endTime', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                />
              </div>
            </div>

            {/* 地点 */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">活动地点</label>
              <div className="flex items-center gap-3 mb-3">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={activity.isOnline}
                    onChange={(e) => update('isOnline', e.target.checked)}
                    className="w-4 h-4 text-primary rounded border-slate-300 focus:ring-primary"
                  />
                  <span className="text-sm text-slate-700">线上活动</span>
                </label>
              </div>
              <input
                type="text"
                value={activity.location}
                onChange={(e) => update('location', e.target.value)}
                placeholder={activity.isOnline ? '线上平台名称' : '活动举办地址'}
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
              />
            </div>

            {/* 价格与人数 */}
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">票价（元）</label>
                <input
                  type="number"
                  min="0"
                  value={activity.price}
                  onChange={(e) => update('price', Number(e.target.value))}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">最大人数</label>
                <input
                  type="number"
                  min="1"
                  value={activity.maxParticipants}
                  onChange={(e) => update('maxParticipants', Number(e.target.value))}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">主办方</label>
                <input
                  type="text"
                  value={activity.organizers}
                  onChange={(e) => update('organizers', e.target.value)}
                  placeholder="主办方名称"
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                />
              </div>
            </div>

            {/* 标签 */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                <Tag className="w-4 h-4 inline mr-1" />
                活动标签
              </label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                  placeholder="输入标签后按回车添加"
                  className="flex-1 px-4 py-2 rounded-lg border border-slate-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                />
                <button
                  type="button"
                  onClick={addTag}
                  className="px-3 py-2 bg-primary text-white rounded-lg hover:bg-primary-light transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {activity.tags.map((tag) => (
                  <span key={tag} className="inline-flex items-center gap-1 px-2.5 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-medium">
                    {tag}
                    <button type="button" onClick={() => removeTag(tag)} className="hover:text-red-500">
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 步骤2：活动详情 */}
        {currentStep === 'detail' && (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-xl font-bold text-slate-800 mb-6">活动详情</h2>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">详细描述</label>
              <textarea
                value={activity.detail}
                onChange={(e) => update('detail', e.target.value)}
                placeholder="请详细描述活动内容、亮点、参与方式等信息..."
                rows={12}
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm resize-y leading-relaxed"
              />
            </div>

            {activity.isOnline && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">线上链接</label>
                <input
                  type="url"
                  value={activity.onlineUrl || ''}
                  onChange={(e) => update('onlineUrl', e.target.value)}
                  placeholder="线上活动链接"
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                />
              </div>
            )}
          </div>
        )}

        {/* 步骤3：嘉宾与议程 */}
        {currentStep === 'speakers' && (
          <div className="space-y-8 animate-fade-in">
            <h2 className="text-xl font-bold text-slate-800 mb-6">嘉宾与议程</h2>

            {/* 嘉宾管理 */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-semibold text-slate-700">演讲嘉宾</h3>
                <button
                  type="button"
                  onClick={addSpeaker}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-primary border border-primary/30 rounded-lg hover:bg-blue-50 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  添加嘉宾
                </button>
              </div>
              {activity.speakers.length === 0 ? (
                <div className="text-center py-8 text-slate-400 bg-slate-50 rounded-lg">
                  <Users className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">暂无嘉宾，点击上方按钮添加</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {activity.speakers.map((speaker, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                        {speaker.name ? speaker.name[0] : '?'}
                      </div>
                      <div className="flex-1 grid grid-cols-2 gap-3">
                        <input
                          type="text"
                          value={speaker.name}
                          onChange={(e) => updateSpeaker(i, 'name', e.target.value)}
                          placeholder="嘉宾姓名"
                          className="px-3 py-2 rounded-lg border border-slate-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm"
                        />
                        <input
                          type="text"
                          value={speaker.title}
                          onChange={(e) => updateSpeaker(i, 'title', e.target.value)}
                          placeholder="嘉宾职位/头衔"
                          className="px-3 py-2 rounded-lg border border-slate-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => removeSpeaker(i)}
                        className="p-1.5 text-slate-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* 议程管理 */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-semibold text-slate-700">活动议程</h3>
                <button
                  type="button"
                  onClick={addAgendaItem}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-primary border border-primary/30 rounded-lg hover:bg-blue-50 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  添加议程
                </button>
              </div>
              {activity.agenda.length === 0 ? (
                <div className="text-center py-8 text-slate-400 bg-slate-50 rounded-lg">
                  <Calendar className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">暂无议程，点击上方按钮添加</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {activity.agenda.map((item, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
                      <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                        {i + 1}
                      </div>
                      <div className="flex-1 grid grid-cols-3 gap-3">
                        <input
                          type="text"
                          value={item.time}
                          onChange={(e) => updateAgendaItem(i, 'time', e.target.value)}
                          placeholder="时间 (如 14:00-15:00)"
                          className="px-3 py-2 rounded-lg border border-slate-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm"
                        />
                        <input
                          type="text"
                          value={item.title}
                          onChange={(e) => updateAgendaItem(i, 'title', e.target.value)}
                          placeholder="议程主题"
                          className="px-3 py-2 rounded-lg border border-slate-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm"
                        />
                        <input
                          type="text"
                          value={item.speaker || ''}
                          onChange={(e) => updateAgendaItem(i, 'speaker', e.target.value)}
                          placeholder="演讲者（可选）"
                          className="px-3 py-2 rounded-lg border border-slate-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => removeAgendaItem(i)}
                        className="p-1.5 text-slate-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* 底部按钮 */}
        <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-200">
          <button
            type="button"
            onClick={() => stepIndex > 0 && setCurrentStep(STEPS[stepIndex - 1].key)}
            disabled={stepIndex === 0}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            上一步
          </button>

          {stepIndex < STEPS.length - 1 ? (
            <button
              type="button"
              onClick={() => setCurrentStep(STEPS[stepIndex + 1].key)}
              className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-lg text-sm font-medium bg-primary text-white hover:bg-primary-light shadow-md shadow-primary/20 transition-all"
            >
              下一步
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-lg text-sm font-medium bg-gradient-to-r from-blue-600 to-cyan-500 text-white hover:from-blue-700 hover:to-cyan-600 shadow-lg shadow-blue-500/20 transition-all"
            >
              <Upload className="w-4 h-4" />
              {isEditing ? '保存修改' : '发布活动'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
