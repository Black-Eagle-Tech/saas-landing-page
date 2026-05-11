<template>
  <!-- Cursor -->
  <div
    v-if="enabled"
    ref="cursor"
    class="pointer-events-none fixed left-0 top-0 z-[99999] hidden h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-400/70 bg-violet-500/20 backdrop-blur-sm md:block"
  />

  <!-- Glow -->
  <div
    v-if="enabled"
    ref="cursorGlow"
    class="pointer-events-none fixed left-0 top-0 z-[99998] hidden h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/15 blur-3xl md:block"
  />
</template>

<script setup>
import {
  onMounted,
  onUnmounted,
  ref,
} from 'vue'

const cursor = ref(null)

const cursorGlow = ref(null)

const enabled = ref(false)

let mouseMoveHandler = null

onMounted(() => {
  const isTouchDevice =
    'ontouchstart' in window ||
    navigator.maxTouchPoints > 0

  if (isTouchDevice) {
    return
  }

  enabled.value = true

  mouseMoveHandler = (e) => {
    if (!cursor.value || !cursorGlow.value) {
      return
    }

    cursor.value.style.left = `${e.clientX}px`
    cursor.value.style.top = `${e.clientY}px`

    cursorGlow.value.style.left = `${e.clientX}px`
    cursorGlow.value.style.top = `${e.clientY}px`
  }

  window.addEventListener('mousemove', mouseMoveHandler)
})

onUnmounted(() => {
  if (mouseMoveHandler) {
    window.removeEventListener('mousemove', mouseMoveHandler)
  }
})
</script>