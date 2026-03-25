<script setup lang="ts">
import { ref, watch } from 'vue'
import { useIntersectionObserver } from '@/composables/useAnimations'

const props = defineProps<{
  value: string
  label: string
  icon: string
  delay?: number
}>()

const { elementRef, isVisible } = useIntersectionObserver(0.3)
const displayValue = ref('0')

const animateValue = () => {
  const target = parseInt(props.value)
  if (isNaN(target)) {
    displayValue.value = props.value
    return
  }
  const duration = 1500
  const start = performance.now()

  const animate = (now: number) => {
    const elapsed = now - start
    const progress = Math.min(elapsed / duration, 1)
    const eased = 1 - Math.pow(1 - progress, 4)
    displayValue.value = Math.floor(target * eased).toString()
    if (progress < 1) requestAnimationFrame(animate)
  }
  requestAnimationFrame(animate)
}

watch(isVisible, (val) => {
  if (val) animateValue()
})
</script>

<template>
  <div
    ref="elementRef"
    class="stat-card glass fade-in"
    :class="{ visible: isVisible }"
    :style="{ transitionDelay: `${delay || 0}ms` }"
  >
    <span class="stat-card__icon">{{ icon }}</span>
    <div class="stat-card__value text-gradient">{{ displayValue }}<span class="stat-card__suffix">+</span></div>
    <div class="stat-card__label">{{ label }}</div>
  </div>
</template>

<style scoped>
.stat-card {
  padding: var(--space-xl);
  text-align: center;
  transition: all var(--duration-normal) var(--ease-out-expo),
              opacity var(--duration-slow) var(--ease-out-expo),
              transform var(--duration-slow) var(--ease-out-expo);
  position: relative;
  overflow: hidden;
}

.stat-card::before {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--gradient-card);
  opacity: 0;
  transition: opacity var(--duration-normal) ease;
}

.stat-card:hover::before {
  opacity: 1;
}

.stat-card__icon {
  font-size: 2rem;
  display: block;
  margin-bottom: var(--space-md);
}

.stat-card__value {
  font-family: var(--font-display);
  font-size: 2.8rem;
  font-weight: 700;
  line-height: 1;
  margin-bottom: var(--space-sm);
}

.stat-card__suffix {
  font-size: 1.5rem;
  opacity: 0.7;
}

.stat-card__label {
  font-size: 0.85rem;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-weight: 500;
}
</style>
