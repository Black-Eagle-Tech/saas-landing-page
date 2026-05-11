<template>
  <div
    ref="card"
    class="transition-transform duration-200 ease-out will-change-transform"
    @mousemove="handleMove"
    @mouseleave="resetTilt"
  >

    <slot />

  </div>
</template>

<script setup>
import { ref } from 'vue'

const card = ref(null)

const handleMove = event => {
  const bounds = card.value.getBoundingClientRect()

  const x = event.clientX - bounds.left
  const y = event.clientY - bounds.top

  const centerX = bounds.width / 2
  const centerY = bounds.height / 2

  const rotateX = ((y - centerY) / centerY) * -5
  const rotateY = ((x - centerX) / centerX) * 5

  card.value.style.transform = `
    perspective(1000px)
    rotateX(${rotateX}deg)
    rotateY(${rotateY}deg)
    translateY(-4px)
  `
}

const resetTilt = () => {
  card.value.style.transform = `
    perspective(1000px)
    rotateX(0deg)
    rotateY(0deg)
    translateY(0px)
  `
}
</script>