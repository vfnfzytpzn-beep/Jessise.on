# 通义大模型生态赋能中心 · 活动资讯网站

科技蓝主题的活动资讯平台，支持活动创建、浏览、编辑、删除，参考活动行风格设计。

## 功能特性

- 首页 Hero Banner + 分类 Tab 筛选 + 搜索
- 活动创建（三步式表单：基本信息/详情/嘉宾议程）
- 活动详情页（封面/议程时间线/嘉宾/标签）
- 后台管理（编辑/删除已发布活动）
- 封面图上传（Base64 本地存储）
- 响应式设计（桌面端 + 移动端适配）

## 技术栈

- Next.js 16 (App Router)
- React 19
- Tailwind CSS 4
- Lucide React Icons
- localStorage 持久化

## 本地开发

`ash
npm install
npm run dev
`

访问 http://localhost:3000

## 构建静态文件

`ash
npm run build
`

输出到 ./out 目录

## GitHub Pages 部署

### 方式一：GitHub Actions 自动部署（推荐）

1. 将此仓库推送到 GitHub
2. 进入仓库 Settings > Pages
3. Source 选择 **GitHub Actions**
4. 每次推送到 main 分支会自动构建部署

### 方式二：手动使用 docs 目录部署

1. 将此仓库推送到 GitHub
2. 进入仓库 Settings > Pages
3. Source 选择 **Deploy from a branch**
4. Branch 选择 main，目录选择 /docs
5. 保存后等待部署完成

## 项目结构

`
├── app/                    # 页面路由
│   ├── activity/[id]/     # 活动详情 + 编辑页
│   ├── admin/             # 后台管理
│   ├── create/            # 发布活动
│   ├── globals.css        # 全局样式
│   ├── layout.tsx         # 全局布局
│   └── page.tsx           # 首页
├── components/            # 组件
├── lib/                   # 类型 + 存储逻辑
├── docs/                  # 静态HTML（GitHub Pages用）
├── .github/workflows/     # CI/CD 工作流
└── public/                # 静态资源
`

## License

MIT
