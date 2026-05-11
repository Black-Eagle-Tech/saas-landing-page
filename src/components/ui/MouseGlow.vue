<template>
  <div
    class="pointer-events-none fixed inset-0 z-0 overflow-hidden"
  >

    <div
      class="absolute h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-[140px] transition-transform duration-300 ease-out"
      :style="{
        left: `${x}px`,
        top: `${y}px`,
        background:
          'radial-gradient(circle, rgba(139,92,246,0.22), rgba(59,130,246,0.08), transparent 70%)',
      }"
    />

  </div>
</template>

<script setup>
import {
  ref,
  onMounted,
  onBeforeUnmount,
} from 'vue'

const x = ref(window.innerWidth / 2)

const y = ref(window.innerHeight / 2)

const handleMouseMove = event => {
  x.value = event.clientX
  y.value = event.clientY
}

onMounted(() => {
  window.addEventListener('mousemove', handleMouseMove)
})

onBeforeUnmount(() => {
  window.removeEventListener('mousemove', handleMouseMove)
})
</script>