# SINOSTYLE 项目测试操作手册

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task.

**Goal:** 完整测试 SINOSTYLE 项目的核心功能，确保认证系统、权限管理、i18n 等功能正常工作

**Architecture:**
- NextAuth.js v5 (Auth.js) 做身份验证，支持 Email/Password 登录
- RBAC (Role-Based Access Control) 通过 Next.js Middleware 保护路由
- 管理员后台：产品管理、订单管理、反馈管理
- 用户后台：订单历史、售后申请、反馈提交
- i18n 中英文切换

**Tech Stack:** NextAuth.js v5, Prisma, bcrypt, Vitest

---

## 测试场景

### Task 1: 设置 Vitest 测试框架

**Files:**
- Create: `vitest.config.ts`
- Modify: `package.json`

- [ ] **Step 1: 安装 Vitest**

```bash
npm install -D vitest @vitejs/plugin-react jsdom
```

- [ ] **Step 2: 创建 vitest.config.ts**

```ts
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
  },
});
```

- [ ] **Step 3: 添加测试脚本到 package.json**

```json
{
  "scripts": {
    "test": "vitest",
    "test:run": "vitest run"
  }
}
```

---

### Task 2: 测试认证流程 (注册、登录、登出)

**Files:**
- Create: `src/__tests__/auth.test.ts`
- Test: `/register`, `/login` API

- [ ] **Step 1: 编写认证流程测试**

测试场景：
1. 新用户注册成功
2. 注册重复邮箱返回错误
3. 用户登录成功返回 session
4. 错误密码登录失败
5. 不存在用户登录失败

- [ ] **Step 2: 运行测试验证**

```bash
npm run test:run src/__tests__/auth.test.ts
```

---

### Task 3: 测试 Middleware 路由保护

**Files:**
- Create: `src/__tests__/middleware.test.ts`

- [ ] **Test scenarios:**

1. 未登录访问 `/admin` → 重定向到 `/login`
2. 未登录访问 `/user` → 重定向到 `/login`
3. 已登录普通用户访问 `/admin` → 重定向到 `/login`
4. 已登录管理员访问 `/admin` → 允许访问
5. 已登录用户访问 `/user` → 允许访问

---

### Task 4: 测试管理员后台功能

**Files:**
- Test: `/admin`, `/admin/products`, `/admin/orders`, `/admin/feedback`

- [ ] **Test scenarios:**

1. 管理员登录后访问 `/admin` → 显示管理概览页
2. `/admin/products` → 显示产品列表
3. `/admin/orders` → 显示订单列表
4. `/admin/feedback` → 显示反馈列表

---

### Task 5: 测试用户后台功能

**Files:**
- Test: `/user`, `/user/orders`, `/user/aftersales`, `/user/feedback`

- [ ] **Test scenarios:**

1. 用户登录后访问 `/user` → 显示个人中心
2. `/user/orders` → 显示订单历史
3. `/user/aftersales` → 显示售后申请页
4. `/user/feedback` → 显示反馈提交页

---

### Task 6: 测试 i18n 中英文切换

**Files:**
- Test: Header 语言切换组件

- [ ] **Test scenarios:**

1. 切换语言后刷新页面，语言保持
2. 切换到英文，所有导航文案变为英文
3. 切换到中文，所有导航文案变为中文

---

## 验证标准

1. `npm run typecheck` 通过，无类型错误
2. `npm run build` 构建成功
3. `npm run test:run` 所有测试通过
4. 手动测试核心功能流程正常

---

## 测试账号

- **管理员:** admin@sinostyle.com / admin123
- **测试用户:** test@example.com / test123 (注册获取)