<script setup lang="ts">
import { ref, watch } from 'vue'

const props = defineProps<{
  loading: boolean
}>()

const progress = ref(0)
const visible = ref(false)

watch(() => props.loading, (isLoading) => {
  if (isLoading) {
    visible.value = true
    progress.value = 0
    simulateProgress()
  } else {
    progress.value = 100
    setTimeout(() => {
      visible.value = false
      progress.value = 0
    }, 300)
  }
})

const simulateProgress = () => {
  const interval = setInterval(() => {
    if (!props.loading) {
      clearInterval(interval)
      return
    }
    if (progress.value < 90) {
      progress.value += Math.random() * 15
    }
  }, 100)
}
</script>

<template>
  <div class="loading-bar" :class="{ visible }">
    <div class="loading-bar__progress" :style="{ width: `${progress}%` }"></div>
  </div>
</template>

<style scoped>
.loading-bar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 3px;
  background: transparent;
  z-index: 9999;
  opacity: 0;
  transition: opacity var(--duration-fast) ease;
}

.loading-bar.visible {
  opacity: 1;
}

.loading-bar__progress {
  height: 100%;
  background: var(--gradient-aurora);
  transition: width 100ms ease-out;
  box-shadow: 0 0 10px var(--aurora-violet),
              0 0 20px var(--aurora-cyan);
}
</style>
