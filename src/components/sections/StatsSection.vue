<template>
  <section class="py-24">
    <div class="mx-auto grid max-w-7xl gap-6 px-6 md:grid-cols-2 lg:grid-cols-4">

      <div
        v-for="stat in stats"
        :key="stat.label"
        class="rounded-3xl border border-white/10 bg-white/5 p-10 text-center"
      >
        <div class="text-5xl font-bold text-violet-400">
          {{ stat.value }}
        </div>

        <p class="mt-4 text-zinc-400">
          {{ stat.label }}
        </p>
      </div>

    </div>
  </section>
</template>

<script setup>
const stats = [
  { value: '50K+', label: 'Users' },
  { value: '120%', label: 'Productivity Boost' },
  { value: '99.9%', label: 'Uptime' },
  { value: '4.9/5', label: 'Customer Rating' }
]
</script>