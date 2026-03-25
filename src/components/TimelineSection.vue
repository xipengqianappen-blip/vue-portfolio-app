<script setup lang="ts">
import { useIntersectionObserver } from '@/composables/useAnimations'
import type { TimelineItem } from '@/types'

defineProps<{
  item: TimelineItem
  index: number
}>()

const { elementRef, isVisible } = useIntersectionObserver(0.2)

const typeColors: Record<string, string> = {
  work: 'var(--aurora-cyan)',
  education: 'var(--aurora-violet)',
  achievement: 'var(--aurora-emerald)'
}

const typeLabels: Record<string, string> = {
  work: '工作',
  education: '教育',
  achievement: '成就'
}
</script>

<template>
  <div
    ref="elementRef"
    class="timeline-item"
    :class="[
      index % 2 === 0 ? 'fade-in-left' : 'fade-in-right',
      { visible: isVisible }
    ]"
    :style="{ transitionDelay: `${index * 150}ms` }"
  >
    <div class="timeline-item__dot" :style="{ background: typeColors[item.type] }"></div>
    <div class="timeline-item__content glass">
      <div class="timeline-item__meta">
        <span class="timeline-item__year">{{ item.year }}</span>
        <span class="timeline-item__type" :style="{ color: typeColors[item.type] }">
          {{ typeLabels[item.type] }}
        </span>
      </div>
      <h4 class="timeline-item__title">{{ item.title }}</h4>
      <p class="timeline-item__desc">{{ item.description }}</p>
    </div>
  </div>
</template>

<style scoped>
.timeline-item {
  position: relative;
  padding-left: 40px;
  margin-bottom: var(--space-xl);
}

.timeline-item__dot {
  position: absolute;
  left: 0;
  top: 24px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  box-shadow: 0 0 20px currentColor;
}

.timeline-item__dot::before {
  content: '';
  position: absolute;
  top: 14px;
  left: 50%;
  transform: translateX(-50%);
  width: 2px;
  height: calc(100% + 26px);
  background: rgba(124, 58, 237, 0.1);
}

.timeline-item:last-child .timeline-item__dot::before {
  display: none;
}

.timeline-item__content {
  padding: var(--space-lg);
}

.timeline-item__meta {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  margin-bottom: var(--space-sm);
}

.timeline-item__year {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--text-muted);
}

.timeline-item__type {
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.timeline-item__title {
  font-family: var(--font-display);
  font-size: 1.15rem;
  font-weight: 700;
  margin-bottom: var(--space-xs);
}

.timeline-item__desc {
  font-size: 0.88rem;
  color: var(--text-secondary);
  line-height: 1.6;
}
</style>
