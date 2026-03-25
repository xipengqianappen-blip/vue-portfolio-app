<script setup lang="ts">
const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="footer__inner">
      <div class="footer__top">
        <div class="footer__brand">
          <span class="footer__logo">◆ Aurora</span>
          <p class="footer__tagline">用代码创造无限可能</p>
        </div>

        <div class="footer__links">
          <div class="footer__col">
            <h4>导航</h4>
            <router-link to="/">首页</router-link>
            <router-link to="/projects">项目</router-link>
            <router-link to="/about">关于</router-link>
            <router-link to="/contact">联系</router-link>
          </div>
          <div class="footer__col">
            <h4>社交</h4>
            <a href="#" target="_blank">GitHub</a>
            <a href="#" target="_blank">Twitter</a>
            <a href="#" target="_blank">LinkedIn</a>
            <a href="#" target="_blank">掘金</a>
          </div>
          <div class="footer__col">
            <h4>技术栈</h4>
            <span>Vue 3</span>
            <span>TypeScript</span>
            <span>Vite</span>
            <span>Vue Router</span>
          </div>
        </div>
      </div>

      <div class="footer__bottom">
        <p>&copy; {{ currentYear }} Aurora Dashboard. Built with Vue 3 + TypeScript.</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  border-top: var(--border-subtle);
  padding: var(--space-3xl) var(--space-xl) var(--space-xl);
  margin-top: var(--space-3xl);
}

.footer__inner {
  max-width: 1200px;
  margin: 0 auto;
}

.footer__top {
  display: flex;
  justify-content: space-between;
  gap: var(--space-3xl);
  margin-bottom: var(--space-2xl);
}

.footer__logo {
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 700;
  background: var(--gradient-aurora);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.footer__tagline {
  color: var(--text-muted);
  margin-top: var(--space-sm);
  font-size: 0.9rem;
}

.footer__links {
  display: flex;
  gap: var(--space-3xl);
}

.footer__col {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.footer__col h4 {
  font-size: 0.8rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--text-muted);
  margin-bottom: var(--space-xs);
}

.footer__col a,
.footer__col span {
  font-size: 0.9rem;
  color: var(--text-secondary);
  transition: color var(--duration-fast) ease;
}

.footer__col a:hover {
  color: var(--text-primary);
}

.footer__bottom {
  border-top: var(--border-subtle);
  padding-top: var(--space-lg);
}

.footer__bottom p {
  font-size: 0.8rem;
  color: var(--text-muted);
  text-align: center;
}

@media (max-width: 768px) {
  .footer__top {
    flex-direction: column;
    gap: var(--space-xl);
  }

  .footer__links {
    gap: var(--space-xl);
    flex-wrap: wrap;
  }
}
</style>
