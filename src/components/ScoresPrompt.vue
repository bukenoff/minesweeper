<script setup lang="ts">
import type { ScoresByDifficulty } from '@/stores/scores'
import { ref } from 'vue'

const currentList = ref('easy')

const props = defineProps<{
  scoresByDifficulty: ScoresByDifficulty
}>()

const emit = defineEmits<{
  close: []
}>()
</script>

<template>
  <div class="scores">
    <button
      class="scores__tab"
      :class="{ 'scores__tab--active': currentList === difficulty }"
      v-for="difficulty in Object.keys(props.scoresByDifficulty)"
      :key="difficulty"
      @click="currentList = difficulty"
    >
      {{ difficulty }}
    </button>
    <ol class="scores__list">
      <li class="scores__item">
        1. Marcus aurelius
        <span>3</span>
      </li>
      <li class="scores__item">
        2. Lucius Seneca
        <span>13</span>
      </li>
      <li class="scores__item">
        3. Epictetus
        <span>19</span>
      </li>
    </ol>
    <div class="scores__actions">
      <button @click="emit('close')">Close</button>
    </div>
  </div>
</template>

<style scoped>
.scores {
  background-color: var(--bg-color);
  width: 10rem;
  list-style-position: inside;
}

.scores__list {
  padding: 0;
}

.scores__actions {
  display: flex;
  justify-content: flex-end;
}

.scores__tab {
  border: none;
  cursor: pointer;
  outline: none;
}

.scores__tab--active {
  border-bottom: 1px solid black;
}

.scores__item {
  display: flex;
  justify-content: space-between;
}
</style>
