<script setup lang="ts">
import { ref } from 'vue'
import { useIntersectionObserver } from '@/composables/useAnimations'
import type { Project } from '@/types'

defineProps<{
  project: Project
  delay?: number
}>()

const { elementRef, isVisible } = useIntersectionObserver(0.15)

const isLiked = ref(false)
const likeCount = ref(0)

const toggleLike = () => {
  if (isLiked.value) {
    isLiked.value = false
    likeCount.value--
  } else {
    isLiked.value = true
    likeCount.value++
  }
}
</script>

<template>
  <article
    ref="elementRef"
    class="project-card glass scale-in"
    :class="{ visible: isVisible, featured: project.featured }"
    :style="{ transitionDelay: `${delay || 0}ms` }"
  >
    <div class="project-card__image">
      <div class="project-card__gradient" :style="{ background: project.image }"></div>
      <div class="project-card__overlay">
        <a :href="project.link" target="_blank" class="project-card__btn">
          查看项目 →
        </a>
      </div>
    </div>

    <div class="project-card__body">
      <div class="project-card__tags">
        <span v-for="tag in project.tags" :key="tag" class="tag">{{ tag }}</span>
      </div>
      <h3 class="project-card__title">{{ project.title }}</h3>
      <p class="project-card__desc">{{ project.description }}</p>
    </div>

    <button
      class="project-card__like"
      :class="{ liked: isLiked }"
      @click.stop="toggleLike"
      aria-label="点赞"
    >
      <svg v-if="isLiked" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
      </svg>
      <svg v-else width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
      </svg>
      <span v-if="likeCount > 0" class="like-count">{{ likeCount }}</span>
    </button>
  </article>
</template>

<style scoped>
.project-card {
  overflow: hidden;
  transition: all var(--duration-normal) var(--ease-out-expo),
              opacity var(--duration-slow) var(--ease-out-expo),
              transform var(--duration-slow) var(--ease-out-expo);
  position: relative;
}

.project-card:hover {
  transform: translateY(-6px) scale(1);
  box-shadow: var(--shadow-glow);
}

.project-card__image {
  position: relative;
  height: 220px;
  overflow: hidden;
}

.project-card.featured .project-card__image {
  height: 280px;
}

.project-card__gradient {
  width: 100%;
  height: 100%;
  transition: transform var(--duration-slow) var(--ease-out-expo);
}

.project-card:hover .project-card__gradient {
  transform: scale(1.08);
}

.project-card__overlay {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(10, 10, 15, 0.6);
  opacity: 0;
  transition: opacity var(--duration-normal) ease;
}

.project-card:hover .project-card__overlay {
  opacity: 1;
}

.project-card__btn {
  padding: var(--space-sm) var(--space-lg);
  background: var(--gradient-aurora);
  border-radius: var(--radius-full);
  font-size: 0.85rem;
  font-weight: 600;
  color: white;
  transform: translateY(10px);
  transition: transform var(--duration-normal) var(--ease-out-expo);
}

.project-card:hover .project-card__btn {
  transform: translateY(0);
}

.project-card__body {
  padding: var(--space-lg);
}

.project-card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-xs);
  margin-bottom: var(--space-md);
}

.tag {
  font-size: 0.7rem;
  font-family: var(--font-mono);
  padding: 3px 10px;
  border-radius: var(--radius-full);
  background: rgba(124, 58, 237, 0.1);
  color: var(--aurora-cyan);
  border: 1px solid rgba(6, 182, 212, 0.15);
  letter-spacing: 0.02em;
}

.project-card__title {
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: var(--space-sm);
  letter-spacing: -0.01em;
}

.project-card__desc {
  font-size: 0.88rem;
  color: var(--text-secondary);
  line-height: 1.6;
}

.project-card__like {
  position: absolute;
  right: var(--space-md);
  bottom: var(--space-md);
  display: flex;
  align-items: center;
  gap: var(--space-xs);
  padding: var(--space-xs) var(--space-sm);
  border-radius: var(--radius-full);
  background: rgba(20, 20, 35, 0.8);
  border: var(--border-subtle);
  color: var(--text-secondary);
  transition: all var(--duration-fast) var(--ease-out-expo);
  backdrop-filter: blur(10px);
}

.project-card__like:hover {
  border-color: rgba(244, 63, 94, 0.4);
  background: rgba(244, 63, 94, 0.1);
}

.project-card__like.liked {
  color: var(--aurora-rose);
  border-color: rgba(244, 63, 94, 0.3);
  background: rgba(244, 63, 94, 0.15);
}

.like-count {
  font-size: 0.75rem;
  font-weight: 600;
  min-width: 16px;
  text-align: center;
}
</style>
