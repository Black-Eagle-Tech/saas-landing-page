<template>
  <Transition name="fade">

    <div
      v-if="open"
      class="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-6 backdrop-blur-md"
    >

      <!-- Overlay -->
      <div
        class="absolute inset-0"
        @click="$emit('close')"
      />

      <!-- Modal -->
      <div
        class="relative w-full max-w-4xl overflow-hidden rounded-[32px] border border-white/10 bg-zinc-950 shadow-2xl"
      >

        <!-- Top -->
        <div
          class="flex items-center justify-between border-b border-white/10 px-6 py-5"
        >

          <div>

            <div class="text-lg font-semibold">
              FlowPilot Product Demo
            </div>

            <div class="mt-1 text-sm text-zinc-500">
              AI productivity platform walkthrough
            </div>

          </div>

          <button
            class="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 transition-all duration-300 hover:bg-white/10"
            @click="$emit('close')"
          >

            <X class="h-5 w-5" />

          </button>

        </div>

        <!-- Fake Video -->
        <div
          class="relative aspect-video overflow-hidden bg-black"
        >

          <!-- Background -->
          <div
            class="absolute inset-0 bg-gradient-to-br from-violet-500/20 via-blue-500/10 to-fuchsia-500/20"
          />

          <!-- Glow -->
          <div
            class="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/20 blur-[120px]"
          />

          <!-- Content -->
          <div
            class="relative flex h-full flex-col items-center justify-center"
          >

            <button
              class="glow-violet flex h-24 w-24 items-center justify-center rounded-full bg-violet-600 text-white transition-all duration-300 hover:scale-110 hover:bg-violet-500"
            >

              <Play
                class="ml-1 h-10 w-10 fill-current"
              />

            </button>

            <div class="mt-8 text-3xl font-bold">
              Product Walkthrough
            </div>

            <div class="mt-3 text-zinc-400">
              Explore the future of AI workflow automation
            </div>

          </div>

        </div>

      </div>

    </div>

  </Transition>
</template>

<script setup>
import { Play, X } from 'lucide-vue-next'

defineProps({
  open: Boolean,
})

defineEmits(['close'])
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>