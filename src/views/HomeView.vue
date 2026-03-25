<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useMouseParallax } from '@/composables/useAnimations'
import StatCard from '@/components/StatCard.vue'
import ProjectCard from '@/components/ProjectCard.vue'
import type { Project } from '@/types'

const { x, y } = useMouseParallax()
const heroReady = ref(false)
const typewriterText = ref('')
const showCursor = ref(true)
const typewriterComplete = ref(false)

const targetText = '数字世界'
const typingSpeed = 250

const startTypewriter = () => {
  let index = 0
  typewriterText.value = ''
  
  const type = () => {
    if (index < targetText.length) {
      typewriterText.value += targetText[index]
      index++
      setTimeout(type, typingSpeed)
    } else {
      typewriterComplete.value = true
      setTimeout(() => {
        showCursor.value = false
      }, 800)
    }
  }
  
  type()
}

onMounted(() => {
  setTimeout(() => { 
    heroReady.value = true 
    setTimeout(startTypewriter, 600)
  }, 100)
})

const stats = [
  { value: '50', label: '开源项目', icon: '📦' },
  { value: '1200', label: 'GitHub Stars', icon: '⭐' },
  { value: '86', label: '技术文章', icon: '✍️' },
  { value: '30', label: '合作伙伴', icon: '🤝' },
]

const featuredProjects: Project[] = [
  {
    id: 1,
    title: 'NebulaCMS',
    description: '基于 Vue 3 构建的下一代内容管理系统，支持实时协作编辑与自定义工作流。',
    tags: ['Vue 3', 'TypeScript', 'WebSocket'],
    image: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    link: '#',
    featured: true,
  },
  {
    id: 2,
    title: 'Flux UI',
    description: '高性能组件库，提供 40+ 精心设计的组件，支持主题定制与暗色模式。',
    tags: ['组件库', 'CSS', 'Storybook'],
    image: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    link: '#',
    featured: false,
  },
  {
    id: 3,
    title: 'DataPulse',
    description: '实时数据可视化平台，支持自定义仪表盘、告警规则与团队协作。',
    tags: ['D3.js', 'WebGL', 'Node.js'],
    image: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    link: '#',
    featured: false,
  },
]
</script>

<template>
  <div class="home">
    <!-- Hero Section -->
    <section class="hero">
      <div class="hero__container">
        <div class="hero__content" :class="{ ready: heroReady }">
          <div class="hero__badge stagger-1">
            <span class="badge-dot"></span>
            开源爱好者 · 全栈开发者
          </div>

          <h1 class="hero__title stagger-2">
            用代码编织<br>
            <span class="text-gradient typewriter">{{ typewriterText }}<span v-if="showCursor" class="cursor">|</span></span>的未来
          </h1>

          <p class="hero__subtitle stagger-3">
            专注于现代 Web 技术，致力于构建优雅、高性能的应用。
            热爱开源，相信技术可以改变世界。
          </p>

          <div class="hero__actions stagger-4">
            <router-link to="/projects" class="btn btn--primary">
              浏览项目
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M3 8h10M9 4l4 4-4 4"/>
              </svg>
            </router-link>
            <router-link to="/contact" class="btn btn--ghost">
              联系我
            </router-link>
          </div>
        </div>

        <div
          class="hero__visual"
          :class="{ ready: heroReady }"
          :style="{
            transform: `translate(${x * 15}px, ${y * 15}px)`
          }"
        >
          <div class="hero__card hero__card--1">
            <div class="code-line"><span class="kw">const</span> app = <span class="fn">createApp</span>(App)</div>
            <div class="code-line"><span class="kw">app</span>.<span class="fn">use</span>(router)</div>
            <div class="code-line"><span class="kw">app</span>.<span class="fn">mount</span>(<span class="str">'#app'</span>)</div>
          </div>
          <div class="hero__card hero__card--2">
            <div class="mini-chart">
              <div class="bar" style="height: 40%"></div>
              <div class="bar" style="height: 65%"></div>
              <div class="bar" style="height: 45%"></div>
              <div class="bar" style="height: 80%"></div>
              <div class="bar" style="height: 55%"></div>
              <div class="bar" style="height: 90%"></div>
              <div class="bar" style="height: 70%"></div>
            </div>
          </div>
          <div class="hero__card hero__card--3">
            <span class="emoji-float">🚀</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="stats">
      <div class="stats__grid">
        <StatCard
          v-for="(stat, i) in stats"
          :key="stat.label"
          :value="stat.value"
          :label="stat.label"
          :icon="stat.icon"
          :delay="i * 100"
        />
      </div>
    </section>

    <!-- Featured Projects -->
    <section class="featured">
      <div class="section-container">
        <div class="section-header">
          <span class="section-tag">精选作品</span>
          <h2 class="section-title">
            近期<span class="text-gradient">项目</span>
          </h2>
          <p class="section-desc">每个项目都倾注了对代码质量与用户体验的极致追求</p>
        </div>

        <div class="featured__grid">
          <ProjectCard
            v-for="(project, i) in featuredProjects"
            :key="project.id"
            :project="project"
            :delay="i * 120"
          />
        </div>

        <div class="featured__cta">
          <router-link to="/projects" class="btn btn--ghost">
            查看全部项目 →
          </router-link>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
      <div class="cta-card glass">
        <div class="cta-glow"></div>
        <h2 class="cta-title">
          有想法？<span class="text-gradient">一起实现它</span>
        </h2>
        <p class="cta-desc">无论是开源协作还是商业项目，欢迎随时联系</p>
        <router-link to="/contact" class="btn btn--primary btn--lg">
          开始对话
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M3 8h10M9 4l4 4-4 4"/>
          </svg>
        </router-link>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* ── Hero ─────────────────────────────────── */
.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: 120px var(--space-xl) var(--space-3xl);
}

.hero__container {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-3xl);
  align-items: center;
  width: 100%;
}

.hero__content > * {
  opacity: 0;
  transform: translateY(25px);
  transition: opacity 0.8s var(--ease-out-expo),
              transform 0.8s var(--ease-out-expo);
}

.hero__content.ready > * {
  opacity: 1;
  transform: translateY(0);
}

.hero__badge {
  display: inline-flex;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-xs) var(--space-md);
  background: rgba(124, 58, 237, 0.08);
  border: 1px solid rgba(124, 58, 237, 0.15);
  border-radius: var(--radius-full);
  font-size: 0.82rem;
  color: var(--text-secondary);
  margin-bottom: var(--space-lg);
  width: fit-content;
}

.badge-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--aurora-emerald);
  box-shadow: 0 0 8px var(--aurora-emerald);
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}

.hero__title {
  font-family: var(--font-display);
  font-size: clamp(2.5rem, 5vw, 3.8rem);
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.03em);
  margin-bottom: var(--space-lg);
}

.typewriter {
  display: inline;
}

.cursor {
  display: inline-block;
  animation: blink 1s step-end infinite;
  margin-left: 2px;
}

@keyframes blink {
  0%, 50% { opacity: 1; }
  51%, 100% { opacity: 0; }
}

.hero__subtitle {
  font-size: 1.1rem;
  color: var(--text-secondary);
  line-height: 1.7;
  max-width: 480px;
  margin-bottom: var(--space-xl);
}

.hero__actions {
  display: flex;
  gap: var(--space-md);
}

/* Hero Visual */
.hero__visual {
  position: relative;
  height: 400px;
  opacity: 0;
  transform: scale(0.9);
  transition: opacity 1s var(--ease-out-expo) 0.3s,
              transform 1s var(--ease-out-expo) 0.3s;
}

.hero__visual.ready {
  opacity: 1;
  transform: scale(1);
}

.hero__card {
  position: absolute;
  border-radius: var(--radius-md);
  backdrop-filter: blur(20px);
  border: var(--border-subtle);
  animation: cardFloat 6s ease-in-out infinite;
}

.hero__card--1 {
  top: 20%;
  left: 10%;
  padding: var(--space-lg);
  background: rgba(20, 20, 35, 0.8);
  font-family: var(--font-mono);
  font-size: 0.82rem;
  line-height: 1.8;
  animation-delay: 0s;
}

.code-line .kw { color: var(--aurora-violet); }
.code-line .fn { color: var(--aurora-cyan); }
.code-line .str { color: var(--aurora-emerald); }

.hero__card--2 {
  bottom: 15%;
  right: 5%;
  padding: var(--space-lg);
  background: rgba(20, 20, 35, 0.8);
  animation-delay: -2s;
}

.mini-chart {
  display: flex;
  align-items: flex-end;
  gap: 6px;
  height: 80px;
}

.bar {
  width: 16px;
  border-radius: 4px 4px 0 0;
  background: var(--gradient-aurora);
  transition: height 0.5s var(--ease-out-expo);
  opacity: 0.8;
}

.bar:nth-child(even) {
  background: var(--gradient-cool);
}

.hero__card--3 {
  top: 5%;
  right: 20%;
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(20, 20, 35, 0.8);
  border-radius: var(--radius-lg);
  animation-delay: -4s;
}

.emoji-float {
  font-size: 1.5rem;
}

@keyframes cardFloat {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-15px); }
}

/* ── Stats ────────────────────────────────── */
.stats {
  padding: 0 var(--space-xl) var(--space-3xl);
}

.stats__grid {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-md);
}

/* ── Featured ─────────────────────────────── */
.section-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: var(--space-3xl) var(--space-xl);
}

.section-header {
  text-align: center;
  margin-bottom: var(--space-2xl);
}

.section-tag {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--aurora-cyan);
  text-transform: uppercase;
  letter-spacing: 0.15em;
}

.section-title {
  font-family: var(--font-display);
  font-size: clamp(2rem, 4vw, 2.8rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  margin-top: var(--space-sm);
  margin-bottom: var(--space-md);
}

.section-desc {
  color: var(--text-secondary);
  font-size: 1rem;
  max-width: 500px;
  margin: 0 auto;
}

.featured__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-lg);
}

.featured__cta {
  text-align: center;
  margin-top: var(--space-2xl);
}

/* ── CTA ──────────────────────────────────── */
.cta-section {
  padding: var(--space-2xl) var(--space-xl) var(--space-3xl);
}

.cta-card {
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
  padding: var(--space-3xl) var(--space-2xl);
  position: relative;
  overflow: hidden;
}

.cta-glow {
  position: absolute;
  width: 300px;
  height: 300px;
  background: var(--aurora-violet);
  border-radius: 50%;
  filter: blur(120px);
  opacity: 0.1;
  top: -50%;
  left: 50%;
  transform: translateX(-50%);
}

.cta-title {
  font-family: var(--font-display);
  font-size: clamp(1.8rem, 3.5vw, 2.5rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  margin-bottom: var(--space-md);
  position: relative;
}

.cta-desc {
  color: var(--text-secondary);
  margin-bottom: var(--space-xl);
  font-size: 1rem;
  position: relative;
}

/* ── Buttons ──────────────────────────────── */
.btn {
  display: inline-flex;
  align-items: center;
  gap: var(--space-sm);
  padding: 12px 28px;
  border-radius: var(--radius-full);
  font-size: 0.9rem;
  font-weight: 600;
  transition: all var(--duration-normal) var(--ease-out-expo);
  letter-spacing: 0.01em;
}

.btn--primary {
  background: var(--gradient-aurora);
  color: white;
  box-shadow: 0 4px 20px rgba(124, 58, 237, 0.3);
}

.btn--primary:hover {
  box-shadow: 0 6px 30px rgba(124, 58, 237, 0.5);
  transform: translateY(-2px);
}

.btn--ghost {
  border: var(--border-subtle);
  color: var(--text-primary);
  background: transparent;
}

.btn--ghost:hover {
  border-color: rgba(124, 58, 237, 0.4);
  background: rgba(124, 58, 237, 0.05);
}

.btn--lg {
  padding: 16px 36px;
  font-size: 1rem;
}

/* ── Responsive ───────────────────────────── */
@media (max-width: 1024px) {
  .hero__container {
    grid-template-columns: 1fr;
  }

  .hero__visual {
    display: none;
  }

  .stats__grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .featured__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .hero {
    padding: 100px var(--space-md) var(--space-2xl);
  }

  .stats__grid {
    grid-template-columns: 1fr 1fr;
    gap: var(--space-sm);
  }

  .featured__grid {
    grid-template-columns: 1fr;
  }

  .hero__actions {
    flex-direction: column;
  }

  .btn {
    justify-content: center;
  }
}
</style>
