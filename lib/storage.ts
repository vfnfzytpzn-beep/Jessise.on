import { Activity } from './types';

const STORAGE_KEY = 'tongyi_activities';

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 8);
}

export function getActivities(): Activity[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) {
    const demo = getDemoActivities();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(demo));
    return demo;
  }
  return JSON.parse(data);
}

export function getActivityById(id: string): Activity | undefined {
  return getActivities().find((a) => a.id === id);
}

export function saveActivity(activity: Activity): Activity {
  const activities = getActivities();
  if (activity.id) {
    const index = activities.findIndex((a) => a.id === activity.id);
    if (index >= 0) {
      activities[index] = activity;
    } else {
      activities.unshift(activity);
    }
  } else {
    activity.id = generateId();
    activity.createdAt = new Date().toISOString();
    activities.unshift(activity);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(activities));
  return activity;
}

export function deleteActivity(id: string): void {
  const activities = getActivities().filter((a) => a.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(activities));
}

function getDemoActivities(): Activity[] {
  const now = new Date();
  return [
    {
      id: 'demo1',
      title: '通义大模型技术沙龙·第12期',
      description: '深入探讨通义大模型最新技术进展，分享行业应用实践案例，与顶尖开发者面对面交流。',
      detail: '本期技术沙龙将聚焦通义大模型的最新技术突破，包括模型架构优化、推理加速、多模态融合等核心议题。我们邀请了来自阿里云、高校和企业的专家，共同探讨大模型在智能制造、金融科技、医疗健康等领域的落地实践。\n\n沙龙设有自由交流环节，参会者可与演讲嘉宾一对一深度沟通。同时提供现场Demo演示，让您亲身体验通义大模型的强大能力。',
      category: '技术沙龙',
      status: 'upcoming',
      startTime: new Date(now.getTime() + 7 * 86400000).toISOString().slice(0, 16),
      endTime: new Date(now.getTime() + 7 * 86400000 + 4 * 3600000).toISOString().slice(0, 16),
      location: '杭州市余杭区阿里巴巴西溪园区',
      isOnline: false,
      price: 0,
      maxParticipants: 200,
      currentParticipants: 87,
      organizers: '通义大模型生态赋能中心',
      tags: ['大模型', '技术交流', '免费'],
      agenda: [
        { time: '14:00-14:30', title: '签到入场', speaker: '' },
        { time: '14:30-15:10', title: '通义大模型技术架构演进', speaker: '张明' },
        { time: '15:10-15:50', title: '多模态大模型落地实践', speaker: '李华' },
        { time: '15:50-16:10', title: '茶歇交流', speaker: '' },
        { time: '16:10-16:50', title: '圆桌讨论：大模型生态建设', speaker: '全体嘉宾' },
        { time: '16:50-17:30', title: '自由交流 & Demo演示', speaker: '' },
      ],
      speakers: [
        { name: '张明', title: '阿里云高级技术专家' },
        { name: '李华', title: '浙大计算机学院教授' },
      ],
      createdAt: now.toISOString(),
    },
    {
      id: 'demo2',
      title: '2026 AI行业峰会·杭州站',
      description: '汇聚全球AI领域顶尖专家，共话人工智能产业未来发展趋势与机遇。',
      detail: '2026 AI行业峰会（杭州站）是华东地区最具影响力的人工智能行业盛会。本届峰会以"智领未来·共创生态"为主题，邀请了50+行业领袖、100+企业代表，围绕大模型、AIGC、智能体等前沿话题展开深度对话。\n\n峰会设有主论坛、分论坛、展区三大板块，覆盖技术、产品、投资等多个维度，是了解AI行业最新动态、拓展人脉资源的绝佳机会。',
      category: '行业峰会',
      status: 'upcoming',
      startTime: new Date(now.getTime() + 21 * 86400000).toISOString().slice(0, 16),
      endTime: new Date(now.getTime() + 22 * 86400000).toISOString().slice(0, 16),
      location: '杭州国际博览中心',
      isOnline: false,
      price: 299,
      maxParticipants: 1000,
      currentParticipants: 432,
      organizers: '通义大模型生态赋能中心 / 杭州市人工智能学会',
      tags: ['AI', '行业峰会', '大模型', 'AIGC'],
      agenda: [
        { time: '09:00-09:30', title: '开幕致辞', speaker: '王强' },
        { time: '09:30-10:30', title: '主旨演讲：AI大模型时代', speaker: '陈博' },
        { time: '10:30-12:00', title: '行业应用分论坛', speaker: '' },
        { time: '14:00-17:00', title: '技术深度分论坛', speaker: '' },
      ],
      speakers: [
        { name: '王强', title: '杭州市人工智能学会理事长' },
        { name: '陈博', title: '某头部AI企业CTO' },
      ],
      createdAt: now.toISOString(),
    },
    {
      id: 'demo3',
      title: '通义大模型应用开发实战营',
      description: '3天集中培训，从零掌握通义大模型API调用与AI应用开发全流程。',
      detail: '通义大模型应用开发实战营是一门面向开发者的实战培训课程。课程采用"理论+实操"双轨模式，由浅入深地带您掌握：\n\n1. 通义大模型API核心调用方法\n2. Prompt Engineering最佳实践\n3. RAG知识库搭建与优化\n4. Agent智能体开发\n5. 多模态应用集成\n\n每位学员将获得专属API调用额度，并完成一个完整的AI应用项目。',
      category: '培训课程',
      status: 'ongoing',
      startTime: new Date(now.getTime() - 1 * 86400000).toISOString().slice(0, 16),
      endTime: new Date(now.getTime() + 2 * 86400000).toISOString().slice(0, 16),
      location: '线上直播（腾讯会议）',
      isOnline: true,
      onlineUrl: 'https://meeting.tencent.com/dm/r/xxxx',
      price: 199,
      maxParticipants: 50,
      currentParticipants: 48,
      organizers: '通义大模型生态赋能中心',
      tags: ['培训', '实战', 'API开发', '线上'],
      agenda: [
        { time: 'Day1 09:00-12:00', title: '通义大模型API基础', speaker: '赵磊' },
        { time: 'Day1 14:00-17:00', title: 'Prompt Engineering实战', speaker: '赵磊' },
        { time: 'Day2 09:00-12:00', title: 'RAG知识库搭建', speaker: '刘洋' },
        { time: 'Day2 14:00-17:00', title: 'Agent开发入门', speaker: '刘洋' },
        { time: 'Day3 09:00-17:00', title: '项目实战 & 答辩', speaker: '全体导师' },
      ],
      speakers: [
        { name: '赵磊', title: '通义大模型技术布道师' },
        { name: '刘洋', title: '阿里云解决方案架构师' },
      ],
      createdAt: now.toISOString(),
    },
    {
      id: 'demo4',
      title: '开源之夏·通义社区Meetup',
      description: '开源之夏2026通义社区线下聚会，分享开源贡献经验，共建大模型开源生态。',
      detail: '开源之夏·通义社区Meetup是面向开源爱好者和开发者的社区活动。本次Meetup将分享通义开源项目最新进展、开源贡献指南，以及社区优秀项目展示。\n\n活动包含Lightning Talk环节，欢迎社区成员报名5分钟快闪演讲！',
      category: '开源活动',
      status: 'ended',
      startTime: new Date(now.getTime() - 14 * 86400000).toISOString().slice(0, 16),
      endTime: new Date(now.getTime() - 14 * 86400000 + 4 * 3600000).toISOString().slice(0, 16),
      location: '上海浦东新区张江科学城',
      isOnline: false,
      price: 0,
      maxParticipants: 150,
      currentParticipants: 150,
      organizers: '通义开源社区 / 开源之夏组委会',
      tags: ['开源', '社区', 'Meetup', '免费'],
      agenda: [
        { time: '13:30-14:00', title: '签到', speaker: '' },
        { time: '14:00-14:40', title: '通义开源年度回顾', speaker: '周婷' },
        { time: '14:40-16:00', title: 'Lightning Talk', speaker: '社区成员' },
        { time: '16:00-17:00', title: '自由交流', speaker: '' },
      ],
      speakers: [
        { name: '周婷', title: '通义开源运营负责人' },
      ],
      createdAt: now.toISOString(),
    },
    {
      id: 'demo5',
      title: '通义灵码2.0新品发布会',
      description: '通义灵码2.0重磅发布，全新AI编程助手带来革命性编码体验。',
      detail: '通义灵码2.0新品发布会将正式发布新一代AI编程助手——通义灵码2.0。本次发布会将全方位展示灵码2.0的核心能力升级：\n\n- 更强大的代码生成与补全\n- 全新项目级理解能力\n- 多文件协同编辑\n- 个性化代码风格适配\n- 企业级安全合规支持\n\n发布会同步开启线上直播，欢迎预约观看！',
      category: '产品发布',
      status: 'upcoming',
      startTime: new Date(now.getTime() + 3 * 86400000).toISOString().slice(0, 16),
      endTime: new Date(now.getTime() + 3 * 86400000 + 2 * 3600000).toISOString().slice(0, 16),
      location: '线上直播',
      isOnline: true,
      onlineUrl: 'https://live.aliyun.com/xxxx',
      price: 0,
      maxParticipants: 5000,
      currentParticipants: 1283,
      organizers: '阿里云通义实验室',
      tags: ['新品发布', 'AI编程', '免费', '线上'],
      agenda: [
        { time: '14:00-14:15', title: '开场致辞', speaker: '吴亮' },
        { time: '14:15-15:00', title: '通义灵码2.0产品发布', speaker: '孙浩' },
        { time: '15:00-15:30', title: '企业客户案例分享', speaker: '嘉宾' },
        { time: '15:30-16:00', title: 'Q&A互动', speaker: '' },
      ],
      speakers: [
        { name: '吴亮', title: '阿里云通义实验室负责人' },
        { name: '孙浩', title: '通义灵码产品经理' },
      ],
      createdAt: now.toISOString(),
    },
  ];
}
