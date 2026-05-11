<template>
  <div class="pointer-events-none absolute inset-0 z-0 overflow-hidden">

    <!-- Particle -->
    <div
      v-for="particle in particles"
      :key="particle.id"
      class="animate-float-particle absolute rounded-full bg-white/10"
      :style="{
        width: `${particle.size}px`,
        height: `${particle.size}px`,
        left: `${particle.left}%`,
        top: `${particle.top}%`,
        animationDuration: `${particle.duration}s`,
        animationDelay: `${particle.delay}s`,
      }"
    />

  </div>
</template>

<script setup>
const particles = Array.from({ length: 28 }, (_, i) => ({
  id: i,

  size: Math.random() * 8 + 4,

  left: Math.random() * 100,

  top: Math.random() * 100,

  duration: Math.random() * 20 + 12,

  delay: Math.random() * 10,
}))
</script>