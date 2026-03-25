<script setup lang="ts">
import SkillBar from '@/components/SkillBar.vue'
import TimelineSection from '@/components/TimelineSection.vue'
import { useIntersectionObserver } from '@/composables/useAnimations'
import type { Skill, TimelineItem } from '@/types'

const { elementRef: aboutRef, isVisible: aboutVisible } = useIntersectionObserver(0.2)

const skills: Skill[] = [
  { name: 'Vue.js / Nuxt', level: 95, color: 'var(--gradient-aurora)', icon: '💚' },
  { name: 'TypeScript', level: 90, color: 'var(--gradient-cool)', icon: '🔷' },
  { name: 'React / Next.js', level: 82, color: 'var(--gradient-warm)', icon: '⚛️' },
  { name: 'Node.js / Express', level: 88, color: 'linear-gradient(90deg, #43e97b, #38f9d7)', icon: '🟢' },
  { name: 'CSS / Tailwind', level: 92, color: 'linear-gradient(90deg, #4facfe, #00f2fe)', icon: '🎨' },
  { name: 'Docker / DevOps', level: 75, color: 'linear-gradient(90deg, #a18cd1, #fbc2eb)', icon: '🐳' },
]

const timeline: TimelineItem[] = [
  {
    year: '2024',
    title: '开源贡献者 · Vue 生态核心团队',
    description: '加入 Vue 生态核心团队，主导多个关键工具的开发与维护。',
    type: 'achievement',
  },
  {
    year: '2023',
    title: '高级前端工程师 · 星辰科技',
    description: '负责公司核心产品前端架构设计，带领团队完成微前端迁移。',
    type: 'work',
  },
  {
    year: '2022',
    title: 'Flux UI 开源组件库发布',
    description: '发布首个开源组件库，半年内获得 2000+ GitHub Stars。',
    type: 'achievement',
  },
  {
    year: '2021',
    title: '前端开发工程师 · 灵感互联',
    description: '参与多个 ToB SaaS 产品开发，掌握大型应用架构设计。',
    type: 'work',
  },
  {
    year: '2020',
    title: '计算机科学学士 · 理工大学',
    description: '以优异成绩毕业，毕业设计获院级优秀论文。',
    type: 'education',
  },
]
</script>

<template>
  <div class="about-page">
    <section class="page-hero">
      <div class="section-container">
        <span class="section-tag">关于我</span>
        <h1 class="page-title">
          代码背后的<span class="text-gradient">创造者</span>
        </h1>
      </div>
    </section>

    <section class="section-container">
      <div
        ref="aboutRef"
        class="about-intro fade-in"
        :class="{ visible: aboutVisible }"
      >
        <div class="about-intro__avatar">
          <div class="avatar-ring">
            <div class="avatar-inner">
              <span>🧑‍💻</span>
            </div>
          </div>
        </div>
        <div class="about-intro__text">
          <h2>你好，我是 <span class="text-gradient">Aurora</span></h2>
          <p>
            一名热爱前端开发的全栈工程师，拥有 5 年以上的 Web 开发经验。
            我专注于 Vue 生态系统，同时对 React、Node.js 等技术保持高度热情。
          </p>
          <p>
            我相信优秀的代码不仅仅是实现功能，更应该是优雅、可维护和高性能的。
            工作之余，我热衷于开源贡献和技术写作，希望用自己的经验帮助更多开发者成长。
          </p>
        </div>
      </div>
    </section>

    <!-- Skills -->
    <section class="section-container">
      <div class="section-header" style="text-align: left;">
        <span class="section-tag">技能树</span>
        <h2 class="section-title">技术<span class="text-gradient">能力</span></h2>
      </div>

      <div class="skills-grid">
        <div class="skills-col">
          <SkillBar
            v-for="(skill, i) in skills.slice(0, 3)"
            :key="skill.name"
            :skill="skill"
            :delay="i * 100"
          />
        </div>
        <div class="skills-col">
          <SkillBar
            v-for="(skill, i) in skills.slice(3)"
            :key="skill.name"
            :skill="skill"
            :delay="(i + 3) * 100"
          />
        </div>
      </div>
    </section>

    <!-- Timeline -->
    <section class="section-container">
      <div class="section-header" style="text-align: left;">
        <span class="section-tag">成长轨迹</span>
        <h2 class="section-title">职业<span class="text-gradient">旅程</span></h2>
      </div>

      <div class="timeline">
        <TimelineSection
          v-for="(item, i) in timeline"
          :key="item.year + item.title"
          :item="item"
          :index="i"
        />
      </div>
    </section>
  </div>
</template>

<style scoped>
.about-page {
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
}

.section-header {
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
  font-size: clamp(1.8rem, 3.5vw, 2.5rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  margin-top: var(--space-sm);
}

.section-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: var(--space-2xl) var(--space-xl);
}

/* About Intro */
.about-intro {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: var(--space-2xl);
  align-items: start;
  padding: var(--space-2xl);
  border-radius: var(--radius-lg);
  background: var(--bg-card);
  backdrop-filter: blur(20px);
  border: var(--border-subtle);
}

.avatar-ring {
  width: 140px;
  height: 140px;
  border-radius: 50%;
  padding: 3px;
  background: var(--gradient-aurora);
}

.avatar-inner {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: var(--bg-secondary);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3.5rem;
}

.about-intro__text h2 {
  font-family: var(--font-display);
  font-size: 1.8rem;
  font-weight: 700;
  margin-bottom: var(--space-lg);
}

.about-intro__text p {
  color: var(--text-secondary);
  line-height: 1.8;
  margin-bottom: var(--space-md);
  font-size: 0.95rem;
}

/* Skills */
.skills-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-2xl);
}

/* Timeline */
.timeline {
  position: relative;
  max-width: 700px;
}

@media (max-width: 768px) {
  .about-intro {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .about-intro__avatar {
    justify-self: center;
  }

  .skills-grid {
    grid-template-columns: 1fr;
  }
}
</style>
