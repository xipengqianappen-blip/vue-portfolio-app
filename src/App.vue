<script setup lang="ts">
import { ref } from 'vue'
import TheNavbar from './components/TheNavbar.vue'
import TheFooter from './components/TheFooter.vue'
import AuroraBackground from './components/AuroraBackground.vue'
import BackToTop from './components/BackToTop.vue'
import LoadingBar from './components/LoadingBar.vue'

const isLoading = ref(false)
</script>

<template>
  <div class="app-root noise-overlay">
    <LoadingBar :loading="isLoading" />
    <AuroraBackground />
    <TheNavbar />
    <main class="main-content">
      <router-view v-slot="{ Component }">
        <transition name="page" mode="out-in" @before-enter="isLoading = true" @after-enter="isLoading = false">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
    <TheFooter />
    <BackToTop />
  </div>
</template>

<style scoped>
.app-root {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
}

/* Page transition */
.page-enter-active,
.page-leave-active {
  transition: opacity 0.4s var(--ease-out-expo),
              transform 0.4s var(--ease-out-expo);
}

.page-enter-from {
  opacity: 0;
  transform: translateY(12px);
}

.page-leave-to {
  opacity: 0;
  transform: translateY(-12px);
}
</style>
