<script setup lang="ts">
import { ref, computed } from 'vue'
import ProjectCard from '@/components/ProjectCard.vue'
import type { Project } from '@/types'

const activeFilter = ref('全部')

const filters = ['全部', 'Vue', 'React', 'Node.js', '工具']

const projects: Project[] = [
  {
    id: 1,
    title: 'NebulaCMS',
    description: '基于 Vue 3 构建的下一代内容管理系统，支持实时协作编辑与自定义工作流。',
    tags: ['Vue', 'TypeScript', 'WebSocket'],
    image: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    link: '#',
    featured: true,
  },
  {
    id: 2,
    title: 'Flux UI',
    description: '高性能组件库，提供 40+ 精心设计的组件，支持主题定制与暗色模式。',
    tags: ['Vue', 'CSS', 'Storybook'],
    image: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    link: '#',
    featured: false,
  },
  {
    id: 3,
    title: 'DataPulse',
    description: '实时数据可视化平台，支持自定义仪表盘、告警规则与团队协作。',
    tags: ['React', 'D3.js', 'Node.js'],
    image: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    link: '#',
    featured: false,
  },
  {
    id: 4,
    title: 'CloudDeploy',
    description: '一键部署工具，支持 Docker、K8s 与多云平台，简化 DevOps 流程。',
    tags: ['Node.js', 'Docker', '工具'],
    image: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    link: '#',
    featured: false,
  },
  {
    id: 5,
    title: 'PixelForge',
    description: '基于 WebGL 的在线图片编辑器，支持图层、滤镜与批量处理。',
    tags: ['React', 'WebGL', 'Canvas'],
    image: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    link: '#',
    featured: true,
  },
  {
    id: 6,
    title: 'APIHub',
    description: 'API 管理与文档生成平台，支持 OpenAPI 规范与自动化测试。',
    tags: ['Vue', 'Node.js', '工具'],
    image: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
    link: '#',
    featured: false,
  },
]

const filteredProjects = computed(() => {
  if (activeFilter.value === '全部') return projects
  return projects.filter((p) =>
    p.tags.some((t) => t.toLowerCase().includes(activeFilter.value.toLowerCase()))
  )
})
</script>

<template>
  <div class="projects-page">
    <section class="page-hero">
      <div class="section-container">
        <span class="section-tag">作品集</span>
        <h1 class="page-title">
          所有<span class="text-gradient">项目</span>
        </h1>
        <p class="page-subtitle">
          从开源工具到商业平台，每一个项目都是技术探索的结晶
        </p>
      </div>
    </section>

    <section class="section-container">
      <div class="filters">
        <button
          v-for="filter in filters"
          :key="filter"
          class="filter-btn"
          :class="{ active: activeFilter === filter }"
          @click="activeFilter = filter"
        >
          {{ filter }}
        </button>
      </div>

      <TransitionGroup name="grid" tag="div" class="projects-grid">
        <ProjectCard
          v-for="(project, i) in filteredProjects"
          :key="project.id"
          :project="project"
          :delay="i * 80"
        />
      </TransitionGroup>
    </section>
  </div>
</template>

<style scoped>
.projects-page {
  padding-top: 80px;
}

.page-hero {
  text-align: center;
  padding: var(--space-3xl) 0 var(--space-xl);
}

.page-title {
  font-family: var(--font-display);
  font-size: clamp(2.2rem, 4.5vw, 3.2rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  margin-top: var(--space-sm);
  margin-bottom: var(--space-md);
}

.page-subtitle {
  color: var(--text-secondary);
  font-size: 1.05rem;
  max-width: 500px;
  margin: 0 auto;
}

.filters {
  display: flex;
  justify-content: center;
  gap: var(--space-sm);
  margin-bottom: var(--space-2xl);
  flex-wrap: wrap;
}

.filter-btn {
  padding: var(--space-sm) var(--space-lg);
  border-radius: var(--radius-full);
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--text-secondary);
  border: var(--border-subtle);
  transition: all var(--duration-fast) ease;
}

.filter-btn:hover {
  color: var(--text-primary);
  border-color: rgba(124, 58, 237, 0.3);
}

.filter-btn.active {
  background: var(--gradient-aurora);
  color: white;
  border-color: transparent;
  box-shadow: 0 4px 16px rgba(124, 58, 237, 0.3);
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-lg);
}

/* TransitionGroup animations */
.grid-enter-active {
  transition: all 0.5s var(--ease-out-expo);
}

.grid-leave-active {
  transition: all 0.3s ease;
  position: absolute;
}

.grid-enter-from {
  opacity: 0;
  transform: scale(0.9) translateY(20px);
}

.grid-leave-to {
  opacity: 0;
  transform: scale(0.9);
}

.grid-move {
  transition: transform 0.5s var(--ease-out-expo);
}

@media (max-width: 1024px) {
  .projects-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .projects-grid {
    grid-template-columns: 1fr;
  }
}
</style>
