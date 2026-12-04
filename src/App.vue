<script setup lang="ts">
import Board from './components/Board.vue'
import ThemeToggle from './components/ThemeToggle.vue'
import ControlPanel from './components/ControlPanel.vue'
import BoardWrapper from './components/BoardWrapper.vue'
import Dialog from './components/ui/Dialog.vue'

import './style.css'
import { useGameSession } from './composables/useGameSession'
import ScoresPrompt from './components/ScoresPrompt.vue'

const { board: boardStore, timer: timerStore, scores: scoresStore } = useGameSession()
</script>

<template>
  <BoardWrapper>
    <ThemeToggle></ThemeToggle>
    <ControlPanel
      :state="boardStore.state"
      :difficulty="boardStore.difficulty"
      :flagsLeft="boardStore.flagsLeft"
      :time="timerStore.time"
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
