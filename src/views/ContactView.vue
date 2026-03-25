<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useIntersectionObserver } from '@/composables/useAnimations'

const { elementRef: formRef, isVisible: formVisible } = useIntersectionObserver(0.1)

const form = reactive({
  name: '',
  email: '',
  subject: '',
  message: '',
})

const submitted = ref(false)
const sending = ref(false)

const handleSubmit = async () => {
  sending.value = true
  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 1500))
  sending.value = false
  submitted.value = true
}

const contactInfo = [
  { icon: '📧', label: '邮箱', value: 'hello@aurora.dev' },
  { icon: '📍', label: '位置', value: '中国 · 上海' },
  { icon: '💬', label: '微信', value: 'aurora_dev' },
]
</script>

<template>
  <div class="contact-page">
    <section class="page-hero">
      <div class="section-container">
        <span class="section-tag">取得联系</span>
        <h1 class="page-title">
          让我们<span class="text-gradient">交流</span>
        </h1>
        <p class="page-subtitle">
          无论是项目合作、技术交流还是简单的打招呼，都欢迎随时联系我
        </p>
      </div>
    </section>

    <section class="section-container">
      <div
        ref="formRef"
        class="contact-grid fade-in"
        :class="{ visible: formVisible }"
      >
        <!-- Info Side -->
        <div class="contact-info">
          <h2>联系方式</h2>
          <p class="contact-info__desc">
            我通常会在 24 小时内回复。期待与你的交流！
          </p>

          <div class="contact-items">
            <div v-for="item in contactInfo" :key="item.label" class="contact-item glass">
              <span class="contact-item__icon">{{ item.icon }}</span>
              <div>
                <div class="contact-item__label">{{ item.label }}</div>
                <div class="contact-item__value">{{ item.value }}</div>
              </div>
            </div>
          </div>

          <div class="social-links">
            <a href="#" class="social-link glass" title="GitHub">
              <svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/>
              </svg>
            </a>
            <a href="#" class="social-link glass" title="Twitter">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            <a href="#" class="social-link glass" title="LinkedIn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
          </div>
        </div>

        <!-- Form Side -->
        <div class="contact-form glass" v-if="!submitted">
          <div class="form-group">
            <label for="name">姓名</label>
            <input
              id="name"
              v-model="form.name"
              type="text"
              placeholder="你的名字"
              class="form-input"
            />
          </div>

          <div class="form-group">
            <label for="email">邮箱</label>
            <input
              id="email"
              v-model="form.email"
              type="email"
              placeholder="your@email.com"
              class="form-input"
            />
          </div>

          <div class="form-group">
            <label for="subject">主题</label>
            <input
              id="subject"
              v-model="form.subject"
              type="text"
              placeholder="关于什么？"
              class="form-input"
            />
          </div>

          <div class="form-group">
            <label for="message">消息</label>
            <textarea
              id="message"
              v-model="form.message"
              rows="5"
              placeholder="你想说的..."
              class="form-input form-textarea"
            ></textarea>
          </div>

          <button
            class="btn btn--primary btn--full"
            @click="handleSubmit"
            :disabled="sending"
          >
            <span v-if="sending" class="spinner"></span>
            <span v-else>发送消息 →</span>
          </button>
        </div>

        <!-- Success State -->
        <div class="contact-success glass" v-else>
          <div class="success-icon">✨</div>
          <h3>消息已发送！</h3>
          <p>感谢你的来信，我会尽快回复。</p>
          <button class="btn btn--ghost" @click="submitted = false">
            再发一条
          </button>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.contact-page {
  padding-top: 80px;
}

.page-hero {
  text-align: center;
  padding: var(--space-3xl) 0 var(--space-xl);
}

.page-title {
  font-family: var(--font-display);
  font-size: clamp(2.2rem, 4.5vw, 3.2rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  margin-top: var(--space-sm);
  margin-bottom: var(--space-md);
}

.page-subtitle {
  color: var(--text-secondary);
  font-size: 1.05rem;
  max-width: 500px;
  margin: 0 auto;
}

.section-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: var(--space-xl);
}

.section-tag {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--aurora-cyan);
  text-transform: uppercase;
  letter-spacing: 0.15em;
}

/* Grid */
.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: var(--space-2xl);
  align-items: start;
}

/* Info */
.contact-info h2 {
  font-family: var(--font-display);
  font-size: 1.8rem;
  font-weight: 700;
  margin-bottom: var(--space-md);
}

.contact-info__desc {
  color: var(--text-secondary);
  font-size: 0.95rem;
  line-height: 1.7;
  margin-bottom: var(--space-xl);
}

.contact-items {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
  margin-bottom: var(--space-xl);
}

.contact-item {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-md) var(--space-lg);
}

.contact-item__icon {
  font-size: 1.4rem;
}

.contact-item__label {
  font-size: 0.75rem;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: 2px;
}

.contact-item__value {
  font-size: 0.95rem;
  font-weight: 500;
}

.social-links {
  display: flex;
  gap: var(--space-sm);
}

.social-link {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-md);
  color: var(--text-secondary);
  transition: all var(--duration-fast) ease;
}

.social-link:hover {
  color: var(--text-primary);
  box-shadow: var(--shadow-glow);
}

/* Form */
.contact-form {
  padding: var(--space-2xl);
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.form-group label {
  font-size: 0.82rem;
  font-weight: 500;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.form-input {
  padding: 14px 18px;
  background: rgba(10, 10, 15, 0.5);
  border: var(--border-subtle);
  border-radius: var(--radius-sm);
  color: var(--text-primary);
  font-family: var(--font-body);
  font-size: 0.95rem;
  outline: none;
  transition: border-color var(--duration-fast) ease,
              box-shadow var(--duration-fast) ease;
}

.form-input::placeholder {
  color: var(--text-muted);
}

.form-input:focus {
  border-color: rgba(124, 58, 237, 0.5);
  box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.1);
}

.form-textarea {
  resize: vertical;
  min-height: 120px;
}

.btn--full {
  width: 100%;
  justify-content: center;
  padding: 16px;
  font-size: 0.95rem;
}

.btn--primary {
  display: inline-flex;
  align-items: center;
  gap: var(--space-sm);
  padding: 12px 28px;
  border-radius: var(--radius-full);
  font-size: 0.9rem;
  font-weight: 600;
  background: var(--gradient-aurora);
  color: white;
  box-shadow: 0 4px 20px rgba(124, 58, 237, 0.3);
  transition: all var(--duration-normal) var(--ease-out-expo);
}

.btn--primary:hover {
  box-shadow: 0 6px 30px rgba(124, 58, 237, 0.5);
  transform: translateY(-2px);
}

.btn--primary:disabled {
  opacity: 0.7;
  cursor: not-allowed;
  transform: none;
}

.btn--ghost {
  display: inline-flex;
  align-items: center;
  gap: var(--space-sm);
  padding: 12px 28px;
  border-radius: var(--radius-full);
  font-size: 0.9rem;
  font-weight: 600;
  border: var(--border-subtle);
  color: var(--text-primary);
  transition: all var(--duration-normal) var(--ease-out-expo);
}

.btn--ghost:hover {
  border-color: rgba(124, 58, 237, 0.4);
  background: rgba(124, 58, 237, 0.05);
}

.spinner {
  width: 20px;
  height: 20px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* Success */
.contact-success {
  padding: var(--space-3xl);
  text-align: center;
}

.success-icon {
  font-size: 3rem;
  margin-bottom: var(--space-lg);
}

.contact-success h3 {
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: var(--space-sm);
}

.contact-success p {
  color: var(--text-secondary);
  margin-bottom: var(--space-xl);
}

@media (max-width: 768px) {
  .contact-grid {
    grid-template-columns: 1fr;
  }
}
</style>
