import { ref, onUnmounted } from 'vue'

export function useTypewriter(text: string, speed = 150) {
  const displayedText = ref('')
  const isTyping = ref(false)
  const isComplete = ref(false)
  let timeoutId: ReturnType<typeof setTimeout> | null = null

  const type = () => {
    isTyping.value = true
    isComplete.value = false
    displayedText.value = ''

    const chars = text.split('')
    let currentIndex = 0

    const typeChar = () => {
      if (currentIndex < chars.length) {
        displayedText.value += chars[currentIndex]
        currentIndex++
        timeoutId = setTimeout(typeChar, speed)
      } else {
        isTyping.value = false
        isComplete.value = true
      }
    }

    typeChar()
  }

  const stop = () => {
    if (timeoutId) {
      clearTimeout(timeoutId)
      timeoutId = null
    }
    isTyping.value = false
  }

  onUnmounted(() => {
    stop()
  })

  return {
    displayedText,
    isTyping,
    isComplete,
    type,
    stop
  }
}
