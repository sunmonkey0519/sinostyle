# SINOSTYLE - Latin & Ballroom Dancewear E-commerce

## Project Overview

**Brand:** 诗诺俊 / SINOSTYLE
**Type:** B2C跨境独立站（拉丁舞服 + 摩登舞服 + 量身定制）
**Stage:** Phase 1 - 基础架构已完成

## Tech Stack

- Next.js 16 (App Router) + TypeScript + Tailwind CSS
- 移动端优先
- i18n: English + 中文

## Commands

```bash
# 开发
npm run dev

# 构建
npm run build

# 类型检查
npm run typecheck

# lint
npm run lint
```

## 目录结构

```
src/
├── app/           # Next.js App Router 页面
├── components/    # UI 组件 (Header, Footer 等)
├── hooks/         # 自定义 React hooks
├── lib/           # 工具函数 (seo.ts)
├── i18n/          # 国际化 (en.ts, zh.ts, index.tsx)
├── styles/        # 全局样式
├── types/         # TypeScript 类型定义
```

## 品牌主题

- 主色：金色 #D4AF37
- 背景：深色 #1A1A2E, #16213E
- 字体：Playfair Display (标题) + Inter (正文)

## 当前进度

- ✅ Phase 1: 项目初始化 + 基础架构
- ⬜ Phase 2: 商品详情页(PDP) + 量体定制
- ⬜ Phase 3: Mini-Cart + 结算 + Stripe支付
- ⬜ Phase 4: 首页品牌展示
- ⬜ Phase 5: 数据模型 (Prisma Schema)
- ⬜ Phase 6: 部署 + 上线检查