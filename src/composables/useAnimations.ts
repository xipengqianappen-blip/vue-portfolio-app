import { ref, onMounted, onUnmounted, type Ref } from 'vue'

export function useIntersectionObserver(
  threshold = 0.1
): { elementRef: Ref<HTMLElement | null>; isVisible: Ref<boolean> } {
  const elementRef = ref<HTMLElement | null>(null)
  const isVisible = ref(false)
  let observer: IntersectionObserver | null = null

  onMounted(() => {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            isVisible.value = true
          }
        })
      },
      { threshold }
    )

    if (elementRef.value) {
      observer.observe(elementRef.value)
    }
  })

  onUnmounted(() => {
    observer?.disconnect()
  })

  return { elementRef, isVisible }
}

export function useMouseParallax() {
  const x = ref(0)
  const y = ref(0)

  const handleMouseMove = (e: MouseEvent) => {
    x.value = (e.clientX / window.innerWidth - 0.5) * 2
    y.value = (e.clientY / window.innerHeight - 0.5) * 2
  }

  onMounted(() => {
    window.addEventListener('mousemove', handleMouseMove)
  })

  onUnmounted(() => {
    window.removeEventListener('mousemove', handleMouseMove)
  })

  return { x, y }
}
