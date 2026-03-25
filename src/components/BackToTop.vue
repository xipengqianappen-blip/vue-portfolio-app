<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const isVisible = ref(false)
let rafId: number | null = null

const checkScroll = () => {
  if (rafId) return
  rafId = requestAnimationFrame(() => {
    isVisible.value = window.scrollY > 300
    rafId = null
  })
}

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}

onMounted(() => {
  window.addEventListener('scroll', checkScroll, { passive: true })
  checkScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', checkScroll)
  if (rafId) cancelAnimationFrame(rafId)
})
</script>

<template>
  <button
    v-show="isVisible"
    class="back-to-top"
    aria-label="返回顶部"
    @click="scrollToTop"
  >
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
      <path d="M12 19V5M5 12l7-7 7 7"/>
    </svg>
  </button>
</template>

<style scoped>
.back-to-top {
  position: fixed;
  bottom: var(--space-xl);
  right: var(--space-xl);
  width: 48px;
  height: 48px;
  border-radius: var(--radius-full);
  background: var(--gradient-aurora);
  border: none;
  color: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 20px rgba(124, 58, 237, 0.4);
  transition: opacity var(--duration-normal) var(--ease-out-expo),
              transform var(--duration-normal) var(--ease-out-expo),
              box-shadow var(--duration-normal) var(--ease-out-expo);
  z-index: 100;
  opacity: 0;
  animation: fadeIn var(--duration-normal) var(--ease-out-expo) forwards;
}

@keyframes fadeIn {
  to {
    opacity: 1;
  }
}

.back-to-top:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 30px rgba(124, 58, 237, 0.6);
}

.back-to-top:active {
  transform: translateY(-2px);
}

.back-to-top[v-show="false"] {
  animation: fadeOut var(--duration-normal) var(--ease-out-expo) forwards;
}

@keyframes fadeOut {
  to {
    opacity: 0;
    transform: translateY(10px);
  }
}

@media (max-width: 640px) {
  .back-to-top {
    bottom: var(--space-lg);
    right: var(--space-lg);
    width: 44px;
    height: 44px;
  }
}
</style>
