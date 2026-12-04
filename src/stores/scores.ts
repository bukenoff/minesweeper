import type { Difficulty } from '@/models/minesweeper'
import { useStorage } from '@vueuse/core'
import { defineStore } from 'pinia'
import { ref } from 'vue'

export type Score = {
  name: string
  time: number
}

export type ScoresByDifficulty = Record<Difficulty, Score[]>

export const useScores = defineStore('scores', () => {
  const showScoresPrompt = ref(false)

  const scoresByDifficulty = useStorage<ScoresByDifficulty>(
    'scores',
    {
      easy: [],
      normal: [],
      hard: [],
    },
    localStorage,
    { mergeDefaults: true },
  )

  function isTopScore(difficulty: Difficulty, score: Score): boolean {
    const list = scoresByDifficulty.value[difficulty]
    if (list.length < 5) {
      return true
    }
    return score.time < list[list.length - 1]!.time
  }

  function addTopScore(difficulty: Difficulty, score: Score): void {
    for (let i = 0; i < scoresByDifficulty.value[difficulty].length; i++) {
      const currentScore = scoresByDifficulty.value[difficulty][i]

      if (!currentScore) continue

      if (currentScore.time > score.time) {
        scoresByDifficulty.value[difficulty][i] = score
        break
      }
    }
  }

  function openScoresModal() {
    showScoresPrompt.value = true
  }

  function closeScoresModal() {
    showScoresPrompt.value = false
  }

  return {
    scoresByDifficulty,
    isTopScore,
    addTopScore,
    showScoresPrompt,
    openScoresModal,
    closeScoresModal,
  }
})
