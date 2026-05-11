<template>
  <div class="pointer-events-none fixed inset-0 overflow-hidden">

    <!-- Top Glow -->
    <div
      class="animate-gradient animate-glow absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-gradient-to-r from-violet-500/10 via-fuchsia-500/10 to-blue-500/10 blur-[140px]"
    />

    <!-- Left Blob -->
    <div
      class="animate-floating-slow absolute left-[-150px] top-[20%] h-[400px] w-[400px] rounded-full bg-blue-500/10 blur-[140px]"
    />

    <!-- Right Blob -->
    <div
      class="animate-floating-slow absolute right-[-150px] top-[60%] h-[400px] w-[400px] rounded-full bg-violet-500/10 blur-[140px]"
      style="animation-delay: 2s;"
    />

    <!-- Bottom Glow -->
    <div
      class="animate-glow absolute bottom-[-200px] left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-blue-500/10 blur-[140px]"
    />

    <!-- Grid Overlay -->
    <div
      class="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:80px_80px]"
    />

    <!-- Noise Texture -->
    <div class="noise absolute inset-0 opacity-[0.03]" />

  </div>
</template>

<style scoped>
.noise {
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E");
}
</style>