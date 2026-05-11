<template>
  <transition name="loader">

    <div
      v-if="visible"
      class="fixed inset-0 z-[9999] flex items-center justify-center bg-zinc-950"
    >

      <!-- Glow -->
      <div
        class="absolute h-[400px] w-[400px] rounded-full bg-violet-500/20 blur-[120px]"
      />

      <!-- Content -->
      <div class="relative flex flex-col items-center">

        <!-- Logo -->
        <div
          class="animate-pulse-glow flex h-24 w-24 items-center justify-center rounded-[28px] bg-gradient-to-br from-violet-600 to-blue-500 text-4xl font-black text-white shadow-2xl shadow-violet-500/30"
        >
          F
        </div>

        <!-- Brand -->
        <div class="mt-8 text-3xl font-black tracking-tight">
          FlowPilot
        </div>

        <!-- Loading -->
        <div class="mt-4 text-sm uppercase tracking-[0.3em] text-zinc-500">
          Loading Experience
        </div>

      </div>

    </div>

  </transition>
</template>

<script setup>
defineProps({
  visible: {
    type: Boolean,
    default: false,
  },
})
</script>

<style scoped>
.loader-enter-active,
.loader-leave-active {
  transition: opacity 0.7s ease;
}

.loader-enter-from,
.loader-leave-to {
  opacity: 0;
}
</style>