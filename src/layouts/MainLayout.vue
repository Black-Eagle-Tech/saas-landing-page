<template>
  <div class="relative min-h-screen bg-zinc-950 text-white">

    <PageLoader :visible="loading" />

    <div
      :class="[
        'transition-opacity duration-700',
        loading
          ? 'pointer-events-none opacity-0'
          : 'opacity-100',
      ]"
    >

      <MouseGlow />

      <CustomCursor />

      <FloatingParticles />

      <ScrollToTop />

      <Navbar />

      <main>

        <slot />

      </main>

    </div>

  </div>
</template>

<script setup>
import {
  ref,
  onMounted,
} from 'vue'

import Navbar from '../components/layout/Navbar.vue'

import MouseGlow from '../components/ui/MouseGlow.vue'

import PageLoader from '../components/ui/PageLoader.vue'

import CustomCursor from '../components/ui/CustomCursor.vue'

import FloatingParticles from '../components/ui/FloatingParticles.vue'

import ScrollToTop from '../components/ui/ScrollToTop.vue'

const loading = ref(true)

onMounted(() => {
  setTimeout(() => {
    loading.value = false
  }, 1800)
})
</script>