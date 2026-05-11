<template>
  <transition name="scroll-top">

    <button
      v-if="visible"
      class="glow-violet fixed bottom-6 right-6 z-[9999] flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-zinc-900/80 text-white backdrop-blur-xl transition-all duration-300 hover:scale-110 hover:border-violet-500/30"
      @click="scrollToTop"
    >

      <svg
        xmlns="http://www.w3.org/2000/svg"
        class="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        stroke-width="2"
      >

        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          d="M5 15l7-7 7 7"
        />

      </svg>

    </button>

  </transition>
</template>

<script setup>
import {
  onMounted,
  onUnmounted,
  ref,
} from 'vue'

const visible = ref(false)

const toggleVisibility = () => {
  visible.value = window.scrollY > 500
}

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  })
}

onMounted(() => {
  window.addEventListener('scroll', toggleVisibility)
})

onUnmounted(() => {
  window.removeEventListener('scroll', toggleVisibility)
})
</script>

<style scoped>
.scroll-top-enter-active,
.scroll-top-leave-active {
  transition:
    opacity 0.3s ease,
    transform 0.3s ease;
}

.scroll-top-enter-from,
.scroll-top-leave-to {
  opacity: 0;
  transform: translateY(20px);
}
</style>