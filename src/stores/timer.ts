import { ref } from 'vue'

import { defineStore } from 'pinia'

export const useTimer = defineStore('timer', () => {
  const time = ref(0)
  let intervalId: ReturnType<typeof setInterval> | undefined

  function start() {
    time.value = 0
    intervalId = setInterval(() => (time.value += 1), 1000)
  }

  function stop() {
    if (intervalId !== undefined) {
      clearInterval(intervalId)
      intervalId = undefined
    }
  }

  function reset() {
    stop()
    time.value = 0
  }

  return {
    time,
    start,
    stop,
    reset,
  }
})
