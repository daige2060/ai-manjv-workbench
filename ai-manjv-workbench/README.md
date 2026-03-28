# AI 漫剧工作台 MVP

这是我已经替你起好的第一版 Web 工作台骨架，方向按我们前面定的需求走：

- 面向抖音短视频漫剧创作
- 支持 **创意 / 小说 / 剧本** 三入口
- 一致性不止人物，还包括 **场景 / 物品**
- 底层预留 **OpenAI-compatible** 模型接入位

## 已完成的内容

### 前端骨架
- 首页 Dashboard
- 项目列表页
- 新建项目页
- 解析预览页
- 资产中心页
- 分镜页
- 预览导出页
- 模型设置页
- 导出记录页

### 基础组件
- Shell 布局
- 项目卡片
- 资产面板
- 分镜卡流
- 状态 Badge

### 数据层准备
- `src/lib/types.ts`
- `src/lib/mock-data.ts`
- `prisma/schema.prisma`

## 下一步建议

### 1. 跑起来
```bash
npm run dev
```

### 2. 接数据库
```bash
npm install prisma @prisma/client
npx prisma generate
npx prisma migrate dev --name init
```

### 3. 接 API
优先接这些：
- `POST /api/projects`
- `POST /api/projects/:id/parse`
- `GET /api/projects/:id/parse-results/latest`
- `POST /api/projects/:id/storyboards/generate`

### 4. 接模型
先做 3 个任务：
- 解析小说/剧本
- 生成剧本
- 生成分镜

## 推荐技术栈
- Next.js App Router
- TypeScript
- Tailwind CSS
- Prisma + PostgreSQL
- OpenAI-compatible Provider Adapter

## 注意
当前页面里的数据是 mock 数据，目的不是假装完成，而是先把：
- 信息架构
- 页面工作流
- 数据关系
- 产品骨架

这些先定住。

后续我可以继续直接往里补：
- API Route
- Prisma Client
- 项目创建表单
- Prompt Builder
- Provider Adapter
- 解析任务接口
