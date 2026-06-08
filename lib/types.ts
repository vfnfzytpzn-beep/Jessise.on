export type ActivityStatus = 'upcoming' | 'ongoing' | 'ended';
export type ActivityCategory = '技术沙龙' | '行业峰会' | '培训课程' | '开源活动' | '产品发布' | '其他';

export interface Speaker {
  name: string;
  title: string;
  avatar?: string;
}

export interface AgendaItem {
  time: string;
  title: string;
  speaker?: string;
}

export interface Activity {
  id: string;
  title: string;
  description: string;
  detail: string;
  category: ActivityCategory;
  status: ActivityStatus;
  coverImage?: string;
  startTime: string;
  endTime: string;
  location: string;
  isOnline: boolean;
  onlineUrl?: string;
  price: number;
  maxParticipants: number;
  currentParticipants: number;
  organizers: string;
  tags: string[];
  agenda: AgendaItem[];
  speakers: Speaker[];
  createdAt: string;
}

export const STATUS_MAP: Record<ActivityStatus, { label: string; color: string }> = {
  upcoming: { label: '即将开始', color: 'bg-amber-100 text-amber-700' },
  ongoing: { label: '进行中', color: 'bg-green-100 text-green-700' },
  ended: { label: '已结束', color: 'bg-gray-100 text-gray-500' },
};

export const CATEGORIES: ActivityCategory[] = ['技术沙龙', '行业峰会', '培训课程', '开源活动', '产品发布', '其他'];

export const CATEGORY_COLORS: Record<ActivityCategory, string> = {
  '技术沙龙': 'from-blue-500 to-cyan-400',
  '行业峰会': 'from-purple-500 to-pink-400',
  '培训课程': 'from-emerald-500 to-teal-400',
  '开源活动': 'from-orange-500 to-yellow-400',
  '产品发布': 'from-red-500 to-rose-400',
  '其他': 'from-slate-500 to-gray-400',
};

export function createEmptyActivity(): Activity {
  return {
    id: '',
    title: '',
    description: '',
    detail: '',
    category: '技术沙龙',
    status: 'upcoming',
    coverImage: '',
    startTime: '',
    endTime: '',
    location: '',
    isOnline: false,
    onlineUrl: '',
    price: 0,
    maxParticipants: 100,
    currentParticipants: 0,
    organizers: '',
    tags: [],
    agenda: [],
    speakers: [],
    createdAt: new Date().toISOString(),
  };
}
