# Random Animal Generator

一个基于 Next.js 16 构建的随机动物生成器站点。当前版本聚焦首页 MVP：用户可以按分类随机生成 1 / 5 / 10 个动物结果，并查看配图、基础介绍与页面内 SEO 内容。

官网：[`randomanimal.app`](https://randomanimal.app)

## 功能概览

- 随机生成动物结果，支持单个或批量生成
- 按分类筛选动物
- 展示动物卡片、图片与基础信息
- 支持复制动物名称
- 内置 SEO 内容区块与 FAQ 结构化数据
- 预留更多随机工具的扩展入口

## 技术栈

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Vitest
- ESLint

## 本地开发

### 环境要求

- Node.js 18 及以上
- npm

### 安装依赖

```bash
npm install
```

### 启动开发环境

```bash
npm run dev
```

默认运行在 [http://localhost:3130](http://localhost:3130)。

### 生产构建

```bash
npm run build
npm run start
```

## 可用脚本

```bash
npm run dev
npm run build
npm run start
npm run crop:animals
npm run lint
npm run test
npm run test:watch
```

## 项目结构

```text
src/
  app/
    layout.tsx
    page.tsx
    globals.css
  components/
    animal-generator.tsx
    animal-grid.tsx
    animal-card.tsx
    category-showcase.tsx
    faq-section.tsx
    seo-content.tsx
    site-header.tsx
    tool-strip.tsx
  data/
    animals.ts
  lib/
    random.ts
  types/
    animal.ts
public/
  animals/
docs/
  design.md
  design-index.md
```

## 主要页面与模块

- `src/app/page.tsx`：首页入口，组合生成器、SEO 内容、FAQ 与结构化数据
- `src/components/animal-generator.tsx`：核心交互区，负责筛选、生成、清空与复制
- `src/data/animals.ts`：静态动物数据源
- `src/lib/random.ts`：随机选择与筛选逻辑
- `docs/design.md`：当前页面与后续扩展方向的设计说明

## 当前产品定位

这个仓库目前实现的是一个 tool-first 的动物发现首页：

- 首屏直接展示随机动物生成器
- 页面下方补充分类展示、SEO 文案与 FAQ
- 导航与工具区块为后续更多生成器预留扩展空间

## 测试与质量检查

提交前建议至少执行：

```bash
npm run lint
npm run test
```

## 后续扩展方向

- Random Animal Wheel
- Drawing Prompt Generator
- Random Pet Generator
- Sea Animal Generator

这些方向已经在 UI 和设计文档中有所预留，但当前仓库的已完成功能仍以首页随机动物生成器为主。
