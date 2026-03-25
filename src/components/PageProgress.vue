<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const progress = ref(0)
const isVisible = ref(false)
let progressInterval: ReturnType<typeof setInterval> | null = null
let completeTimeout: ReturnType<typeof setTimeout> | null = null

const startProgress = () => {
  progress.value = 0
  isVisible.value = true
  
  if (progressInterval) clearInterval(progressInterval)
  if (completeTimeout) clearTimeout(completeTimeout)
  
  progressInterval = setInterval(() => {
    if (progress.value < 85) {
      progress.value += Math.random() * 15 + 5
      if (progress.value > 85) progress.value = 85
    }
  }, 200)
}

const completeProgress = () => {
  if (progressInterval) {
    clearInterval(progressInterval)
    progressInterval = null
  }
  
  progress.value = 100
  
  completeTimeout = setTimeout(() => {
    isVisible.value = false
    setTimeout(() => {
      progress.value = 0
    }, 300)
  }, 300)
}

let unsubscribeBefore: (() => void) | null = null
let unsubscribeAfter: (() => void) | null = null

onMounted(() => {
  unsubscribeBefore = router.beforeEach(() => {
    startProgress()
  })
  
  unsubscribeAfter = router.afterEach(() => {
    completeProgress()
  })
})

onUnmounted(() => {
  if (progressInterval) clearInterval(progressInterval)
  if (completeTimeout) clearTimeout(completeTimeout)
  unsubscribeBefore?.()
  unsubscribeAfter?.()
})
</script>

<template>
  <div
    class="page-progress"
    :class="{ visible: isVisible }"
    :style="{ width: `${progress}%` }"
  />
</template>

<style scoped>
.page-progress {
  position: fixed;
  top: 0;
  left: 0;
  height: 3px;
  background: var(--gradient-aurora);
  z-index: 9999;
  opacity: 0;
  transition: opacity 0.3s ease, width 0.3s var(--ease-out-expo);
  box-shadow: 0 0 10px rgba(124, 58, 237, 0.5);
}

.page-progress.visible {
  opacity: 1;
}
</style>
