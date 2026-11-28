import type { Difficulty } from '@/models/minesweeper'
import { defineStore } from 'pinia'
import { reactive, ref } from 'vue'

type Score = {
  name: string
  time: number
}

type ScoresByDifficulty = Record<Difficulty, Score[]>

export const useScores = defineStore('scores', () => {
  const showScoresPrompt = ref(false)

  const scoresByDifficulty = reactive<ScoresByDifficulty>({
    easy: [],
    normal: [],
    hard: [],
  })

  function isTopScore(difficulty: Difficulty, score: Score): boolean {
    if (scoresByDifficulty[difficulty].length < 5) {
      return true
    }

    let result = false
    for (const topScore of scoresByDifficulty[difficulty]) {
      if (topScore.time > score.time) {
        result = true
        break
      }
    }

    return result
  }

  function addTopScore(difficulty: Difficulty, score: Score): void {
    for (let i = 0; i < scoresByDifficulty[difficulty].length; i++) {
      const currentScore = scoresByDifficulty[difficulty][i]

      if (!currentScore) continue

      if (currentScore.time > score.time) {
        scoresByDifficulty[difficulty][i] = score
        break
      }
    }
  }

  function toggleVisibility(value: boolean) {
    showScoresPrompt.value = !value
  }

  function openScoresModal() {
    showScoresPrompt.value = true
  }

  function closeScoresModal() {
    showScoresPrompt.value = false
  }

  return {
    isTopScore,
    addTopScore,
    showScoresPrompt,
    toggleVisibility,
    openScoresModal,
    closeScoresModal,
  }
})
