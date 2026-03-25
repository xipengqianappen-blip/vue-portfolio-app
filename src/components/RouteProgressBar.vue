<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const progress = ref(0)
const isLoading = ref(false)
const showBar = ref(false)

const router = useRouter()

let progressInterval: ReturnType<typeof setInterval> | null = null
let timeoutId: ReturnType<typeof setTimeout> | null = null

const startProgress = () => {
  isLoading.value = true
  showBar.value = true
  progress.value = 0
  
  if (progressInterval) clearInterval(progressInterval)
  
  progressInterval = setInterval(() => {
    if (progress.value < 90) {
      progress.value += Math.random() * 10
    }
  }, 200)
}

const finishProgress = () => {
  if (progressInterval) {
    clearInterval(progressInterval)
    progressInterval = null
  }
  
  progress.value = 100
  
  if (timeoutId) clearTimeout(timeoutId)
  
  timeoutId = setTimeout(() => {
    isLoading.value = false
    showBar.value = false
    progress.value = 0
  }, 300)
}

router.beforeEach((to, from, next) => {
  if (to.path !== from.path) {
    startProgress()
  }
  next()
})

router.afterEach(() => {
  finishProgress()
})
</script>

<template>
  <Transition name="fade">
    <div v-if="showBar" class="progress-container">
      <div
        class="progress-bar"
        :style="{ width: `${progress}%` }"
      ></div>
    </div>
  </Transition>
</template>

<style scoped>
.progress-container {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: transparent;
  z-index: 9999;
}

.progress-bar {
  height: 100%;
  background: var(--gradient-aurora);
  box-shadow: 0 0 10px rgba(124, 58, 237, 0.7),
              0 0 20px rgba(124, 58, 237, 0.5);
  transition: width 0.2s ease;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
