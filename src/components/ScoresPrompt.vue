<script setup lang="ts">
const emit = defineEmits<{
  close: []
}>()
</script>

<template>
  <div class="scores">
    <ol class="scores__list">
      <li>Marcus aurelius</li>
      <li>Lucius Seneca</li>
      <li>Epictetus</li>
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
</style>
