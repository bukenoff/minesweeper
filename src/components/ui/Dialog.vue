<script setup lang="ts">
import { ref, watchEffect } from 'vue'

const isOpen = defineModel({ type: Boolean, default: false })
const dialogRef = ref<HTMLDialogElement | null>(null)

watchEffect(() => {
  const dialog = dialogRef.value

  if (!dialog) return

  if (isOpen.value && !dialog.open) {
    dialog.showModal()
  } else if (!isOpen.value && dialog.open) {
    dialog.close()
  }
})
</script>

<template>
  <Teleport to="body">
    <dialog ref="dialogRef" class="base-modal" closedby="any" @close="isOpen = false">
      <slot />
    </dialog>
  </Teleport>
</template>

<style scoped>
.base-modal {
  border: none;
  background-color: var(--bg-color);
  color: var(--fg-color);
  border-radius: 8px;
  padding: 1.5rem;
  max-width: 500px;
  width: fit-content;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
}

.base-modal::backdrop {
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(2px);
}
</style>
