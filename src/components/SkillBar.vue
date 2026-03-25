<script setup lang="ts">
import { useIntersectionObserver } from '@/composables/useAnimations'
import type { Skill } from '@/types'

defineProps<{
  skill: Skill
  delay?: number
}>()

const { elementRef, isVisible } = useIntersectionObserver(0.2)
</script>

<template>
  <div
    ref="elementRef"
    class="skill-bar fade-in"
    :class="{ visible: isVisible }"
    :style="{ transitionDelay: `${delay || 0}ms` }"
  >
    <div class="skill-bar__header">
      <span class="skill-bar__icon">{{ skill.icon }}</span>
      <span class="skill-bar__name">{{ skill.name }}</span>
      <span class="skill-bar__level">{{ skill.level }}%</span>
    </div>
    <div class="skill-bar__track">
      <div
        class="skill-bar__fill"
        :style="{
          width: isVisible ? `${skill.level}%` : '0%',
          background: skill.color
        }"
      ></div>
    </div>
  </div>
</template>

<style scoped>
.skill-bar {
  margin-bottom: var(--space-lg);
}

.skill-bar__header {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  margin-bottom: var(--space-sm);
}

.skill-bar__icon {
  font-size: 1.1rem;
}

.skill-bar__name {
  font-size: 0.9rem;
  font-weight: 500;
  flex: 1;
}

.skill-bar__level {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--text-muted);
}

.skill-bar__track {
  height: 6px;
  background: rgba(124, 58, 237, 0.08);
  border-radius: 3px;
  overflow: hidden;
}

.skill-bar__fill {
  height: 100%;
  border-radius: 3px;
  transition: width 1.2s var(--ease-out-expo);
  transition-delay: inherit;
  position: relative;
}

.skill-bar__fill::after {
  content: '';
  position: absolute;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: inherit;
  box-shadow: 0 0 12px currentColor;
  opacity: 0.6;
}
</style>
