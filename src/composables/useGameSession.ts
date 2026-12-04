import { watch } from 'vue'
import { useBoard } from '@/stores/board'
import { useTimer } from '@/stores/timer'
import { useScores } from '@/stores/scores'

export function useGameSession() {
  const board = useBoard()
  const timer = useTimer()
  const scores = useScores()

  watch(
    () => board.state,
    (state) => {
      if (state === 'active') {
        timer.start()
      } else if (state === 'pending') {
        timer.reset() // covers restart + difficulty change
      } else {
        timer.stop() // 'victory' | 'loss'
      }

      if (state === 'victory') {
        recordVictory()
      }
    },
  )

  function recordVictory() {
    const score = { name: 'Player', time: timer.time }
    if (scores.isTopScore(board.difficulty, score)) {
      scores.openScoresModal()
      // TODO: Collect name and save it
    }
  }

  return { board, timer, scores }
}
