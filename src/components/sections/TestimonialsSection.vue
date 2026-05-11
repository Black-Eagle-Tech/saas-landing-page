<template>
  <section id="testimonials" class="relative overflow-hidden py-32">

    <!-- Background Glow -->
    <div
      class="absolute left-0 top-40 h-[300px] w-[300px] rounded-full bg-violet-500/10 blur-[120px]"
    />

    <div
      class="absolute bottom-0 right-0 h-[300px] w-[300px] rounded-full bg-blue-500/10 blur-[120px]"
    />

    <div class="relative mx-auto max-w-7xl px-6">

      <!-- Header -->
      <div class="mx-auto max-w-3xl text-center">

        <div
          class="inline-flex rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-sm text-violet-300"
        >
          Trusted Worldwide
        </div>

        <h2 class="mt-8 text-4xl font-black leading-tight md:text-6xl">
          Loved by modern
          <span class="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
            high-performing teams
          </span>
        </h2>

        <p class="mt-8 text-lg leading-relaxed text-zinc-400">
          Thousands of businesses rely on FlowPilot AI to automate workflows,
          increase productivity and scale faster.
        </p>

      </div>

      <!-- Cards -->
      <div class="mt-24 grid gap-8 lg:grid-cols-3">

        <TiltCard
          v-for="testimonial in testimonials"
          :key="testimonial.name"
        >

          <!-- Testimonial Card -->
          <div
            class="premium-card spotlight reveal group animate-scale-in relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-violet-500/30 hover:bg-white/10"
          >

            <!-- Glow -->
            <div
              class="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            >
              <div
                class="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-blue-500/10"
              />
            </div>

            <!-- Stars -->
            <div class="relative flex items-center gap-1">

              <Star
                v-for="n in 5"
                :key="n"
                class="h-5 w-5 fill-yellow-400 text-yellow-400"
                stroke-width="1.5"
              />

            </div>

            <!-- Quote -->
            <p class="relative mt-8 text-lg leading-relaxed text-zinc-300">
              “{{ testimonial.text }}”
            </p>

            <!-- Bottom -->
            <div class="relative mt-10 flex items-center gap-4">

              <!-- Avatar -->
              <div
                class="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-zinc-900 text-lg font-bold"
              >
                {{ testimonial.initials }}
              </div>

              <!-- Info -->
              <div>

                <div class="flex items-center gap-2">

                  <h3 class="font-semibold">
                    {{ testimonial.name }}
                  </h3>

                  <div
                    class="flex h-5 w-5 items-center justify-center rounded-full bg-blue-500/20 text-blue-400"
                  >

                    <Check class="h-3 w-3" />

                  </div>

                </div>

                <p class="mt-1 text-sm text-zinc-500">
                  {{ testimonial.role }}
                </p>

                <div class="mt-2 text-sm text-violet-400">
                  {{ testimonial.company }}
                </div>

              </div>

            </div>

            <!-- Bottom Border -->
            <div
              class="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-violet-500 to-blue-400 transition-all duration-500 group-hover:w-full"
            />

          </div>

        </TiltCard>

      </div>

    </div>

  </section>
</template>

<script setup>
import {
  Star,
  Check,
} from 'lucide-vue-next'

import { useReveal } from '../../composables/useReveal'

import TiltCard from '../ui/TiltCard.vue'

useReveal()

const testimonials = [
  {
    name: 'Sarah Johnson',
    initials: 'SJ',
    role: 'CEO & Founder',
    company: 'NovaTech',

    text:
      'FlowPilot AI completely transformed how our teams collaborate and manage productivity across departments.',
  },

  {
    name: 'Michael Chen',
    initials: 'MC',
    role: 'Operations Director',
    company: 'Vertex Labs',

    text:
      'The automation features alone saved our company hundreds of hours every single month.',
  },

  {
    name: 'Emma Williams',
    initials: 'EW',
    role: 'Product Manager',
    company: 'ScaleFlow',

    text:
      'One of the most polished and intuitive productivity platforms we have ever implemented.',
  },
]
</script>