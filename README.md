# ◆ Aurora Dashboard

<p align="center">
  <img src="https://img.shields.io/badge/Vue-3.4-42b883?style=flat-square&logo=vue.js" />
  <img src="https://img.shields.io/badge/TypeScript-5.4-3178c6?style=flat-square&logo=typescript" />
  <img src="https://img.shields.io/badge/Vite-5.2-646cff?style=flat-square&logo=vite" />
  <img src="https://img.shields.io/badge/License-MIT-f59e0b?style=flat-square" />
</p>

<p align="center">
  一个基于 <strong>Vue 3 + TypeScript + Vite</strong> 构建的现代化个人作品集 / Dashboard 模板。<br>
  极光主题设计，暗色风格，动画丰富，响应式布局。
</p>

---

## ✨ 特性

- **Vue 3 Composition API** — 使用 `<script setup>` 语法，代码简洁优雅
- **TypeScript** — 完整的类型安全
- **Vue Router 4** — 路由懒加载 + 页面过渡动画
- **极光主题** — 暗色奢华风格，渐变光效，毛玻璃质感
- **丰富动画** — 滚动触发动画、数字滚动、视差效果、TransitionGroup
- **响应式设计** — 完美适配移动端、平板和桌面端
- **零依赖 UI** — 不依赖任何第三方 UI 框架，纯手写 CSS

## 📁 项目结构

```
src/
├── assets/          # 全局样式与设计系统
│   └── main.css
├── components/      # 可复用组件
│   ├── AuroraBackground.vue
│   ├── ProjectCard.vue
│   ├── SkillBar.vue
│   ├── StatCard.vue
│   ├── TheFooter.vue
│   ├── TheNavbar.vue
│   └── TimelineSection.vue
├── composables/     # 组合式函数
│   └── useAnimations.ts
├── router/          # 路由配置
│   └── index.ts
├── types/           # TypeScript 类型定义
│   └── index.ts
├── views/           # 页面组件
│   ├── HomeView.vue
│   ├── ProjectsView.vue
│   ├── AboutView.vue
│   └── ContactView.vue
├── App.vue
└── main.ts
```

## 🚀 快速开始

### 环境要求

- Node.js >= 18
- pnpm / npm / yarn

### 安装与运行

```bash
# 克隆仓库
git clone https://github.com/your-username/vue-aurora-dashboard.git
cd vue-aurora-dashboard

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview
```

## 🎨 设计系统

| 元素 | 说明 |
|------|------|
| **字体** | Playfair Display (标题) + DM Sans (正文) + JetBrains Mono (代码) |
| **配色** | 深空背景 + 极光渐变 (紫 → 青) |
| **动效** | IntersectionObserver 滚动触发 + CSS 过渡 + 数字递增动画 |
| **布局** | CSS Grid + Flexbox，移动端优先 |

## 📜 页面说明

| 页面 | 路径 | 说明 |
|------|------|------|
| 首页 | `/` | Hero 区域 + 统计卡片 + 精选项目 + CTA |
| 项目 | `/projects` | 可筛选的项目展示，TransitionGroup 过渡 |
| 关于 | `/about` | 自我介绍 + 技能进度条 + 时间线 |
| 联系 | `/contact` | 联系表单 + 社交链接 + 成功状态 |

## 🛠 技术栈

- [Vue 3](https://vuejs.org/) — 渐进式 JavaScript 框架
- [TypeScript](https://www.typescriptlang.org/) — JavaScript 的超集
- [Vite](https://vitejs.dev/) — 下一代前端构建工具
- [Vue Router](https://router.vuejs.org/) — Vue.js 官方路由

## 📄 License

[MIT](./LICENSE) © Aurora
