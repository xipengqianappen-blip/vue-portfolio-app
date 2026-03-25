<script setup lang="ts">
</script>

<template>
  <div class="aurora-bg" aria-hidden="true">
    <div class="aurora-orb aurora-orb--violet"></div>
    <div class="aurora-orb aurora-orb--cyan"></div>
    <div class="aurora-orb aurora-orb--emerald"></div>
    <div class="aurora-grid"></div>
  </div>
</template>

<style scoped>
.aurora-bg {
  position: fixed;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  background: var(--bg-primary);
}

.aurora-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(120px);
  opacity: 0.3;
  animation: float 20s ease-in-out infinite;
}

.aurora-orb--violet {
  width: 600px;
  height: 600px;
  background: var(--aurora-violet);
  top: -10%;
  right: -5%;
  animation-delay: 0s;
}

.aurora-orb--cyan {
  width: 500px;
  height: 500px;
  background: var(--aurora-cyan);
  bottom: -10%;
  left: -5%;
  animation-delay: -7s;
}

.aurora-orb--emerald {
  width: 400px;
  height: 400px;
  background: var(--aurora-emerald);
  top: 50%;
  left: 40%;
  animation-delay: -14s;
  opacity: 0.15;
}

.aurora-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(124, 58, 237, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(124, 58, 237, 0.03) 1px, transparent 1px);
  background-size: 60px 60px;
  mask-image: radial-gradient(ellipse 80% 60% at 50% 50%, black, transparent);
}

@keyframes float {
  0%, 100% {
    transform: translate(0, 0) scale(1);
  }
  25% {
    transform: translate(40px, -60px) scale(1.1);
  }
  50% {
    transform: translate(-30px, 40px) scale(0.95);
  }
  75% {
    transform: translate(50px, 20px) scale(1.05);
  }
}
</style>
