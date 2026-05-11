<template>
  <div
    ref="wrapper"
    class="inline-block"
    @mousemove="handleMove"
    @mouseleave="reset"
  >

    <div
      ref="button"
      class="transition-transform duration-200 ease-out will-change-transform"
    >

      <slot />

    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue'

const wrapper = ref(null)

const button = ref(null)

const handleMove = event => {
  const bounds = wrapper.value.getBoundingClientRect()

  const x = event.clientX - bounds.left
  const y = event.clientY - bounds.top

  const moveX = (x - bounds.width / 2) * 0.12
  const moveY = (y - bounds.height / 2) * 0.12

  button.value.style.transform =
    `translate(${moveX}px, ${moveY}px)`
}

const reset = () => {
  button.value.style.transform = 'translate(0px, 0px)'
}
</script>