import { ref, computed, onUnmounted } from 'vue'

interface UseTypewriterOptions {
  text: string
  speed?: number
  delay?: number
  onComplete?: () => void
}

export function useTypewriter(options: UseTypewriterOptions) {
  const { text, speed = 100, delay = 0, onComplete } = options
  
  const displayText = ref('')
  const isTyping = ref(false)
  const isComplete = ref(false)
  let timeoutId: ReturnType<typeof setTimeout> | null = null
  let intervalId: ReturnType<typeof setInterval> | null = null
  
  const showCursor = computed(() => isTyping.value && !isComplete.value)
  
  const startTyping = () => {
    if (isTyping.value) return
    
    isTyping.value = true
    displayText.value = ''
    isComplete.value = false
    
    let currentIndex = 0
    
    timeoutId = setTimeout(() => {
      intervalId = setInterval(() => {
        if (currentIndex < text.length) {
          displayText.value += text[currentIndex]
          currentIndex++
        } else {
          stopTyping()
          isComplete.value = true
          onComplete?.()
        }
      }, speed)
    }, delay)
  }
  
  const stopTyping = () => {
    if (timeoutId) {
      clearTimeout(timeoutId)
      timeoutId = null
    }
    if (intervalId) {
      clearInterval(intervalId)
      intervalId = null
    }
    isTyping.value = false
  }
  
  const reset = () => {
    stopTyping()
    displayText.value = ''
    isComplete.value = false
  }
  
  onUnmounted(() => {
    stopTyping()
  })
  
  return {
    displayText,
    isTyping,
    isComplete,
    showCursor,
    startTyping,
    stopTyping,
    reset
  }
}
