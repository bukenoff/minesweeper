<script setup lang="ts">
import Board from './components/Board.vue'
import ThemeToggle from './components/ThemeToggle.vue'
import ControlPanel from './components/ControlPanel.vue'
import BoardWrapper from './components/BoardWrapper.vue'
import Dialog from './components/ui/Dialog.vue'

import './style.css'
import { useBoard } from './stores/board'
import { useTimer } from './composables/useTimer'
import ScoresPrompt from './components/ScoresPrompt.vue'
import { useScores } from './stores/scores'

const boardStore = useBoard()
const timerStore = useTimer(() => boardStore.state)
const scoresStore = useScores()
</script>

<template>
  <BoardWrapper>
    <ThemeToggle></ThemeToggle>
    <ControlPanel
      :state="boardStore.state"
      :difficulty="boardStore.difficulty"
      :flagsLeft="boardStore.flagsLeft"
      :time="timerStore.time.value"
      @restart="boardStore.restart"
      @openScoresModal="scoresStore.openScoresModal"
    ></ControlPanel>
    <Board></Board>
  </BoardWrapper>

  <Dialog v-model="scoresStore.showScoresPrompt">
    <ScoresPrompt
      @close="scoresStore.closeScoresModal"
      :scoresByDifficulty="scoresStore.scoresByDifficulty"
    ></ScoresPrompt>
  </Dialog>
</template>
