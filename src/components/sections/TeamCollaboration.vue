<template>
  <section class="relative overflow-hidden py-32">

    <!-- Background Glow -->
    <div
      class="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-[140px]"
    />

    <div class="relative mx-auto grid max-w-7xl items-center gap-24 px-6 lg:grid-cols-2">

      <!-- LEFT -->
      <div class="reveal">

        <!-- Badge -->
        <div
          class="inline-flex rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-300"
        >
          Team Collaboration
        </div>

        <!-- Title -->
        <h2 class="mt-8 text-4xl font-black leading-tight md:text-6xl">

          Work together in
          <span class="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
            real-time
          </span>

        </h2>

        <!-- Description -->
        <p class="mt-8 text-lg leading-relaxed text-zinc-400">

          Collaborate seamlessly with your entire team using AI-powered
          workflows, shared dashboards and real-time communication tools.

        </p>

        <!-- Features -->
        <div class="mt-12 space-y-6">

          <div
            v-for="feature in features"
            :key="feature.title"
            class="premium-card spotlight flex gap-5 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
          >

            <!-- Icon -->
            <div
              class="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 to-blue-500/20 text-violet-300"
            >
              <component
                :is="feature.icon"
                class="h-7 w-7"
              />
            </div>

            <!-- Content -->
            <div>

              <h3 class="text-xl font-bold">
                {{ feature.title }}
              </h3>

              <p class="mt-2 leading-relaxed text-zinc-400">
                {{ feature.description }}
              </p>

            </div>

          </div>

        </div>

      </div>

      <!-- RIGHT -->
      <div class="reveal relative">

        <!-- Glow -->
        <div
          class="absolute inset-0 rounded-[40px] bg-gradient-to-br from-violet-500/20 to-blue-500/20 blur-3xl"
        />

        <!-- Main Card -->
        <div
          class="premium-card relative overflow-hidden rounded-[40px] border border-white/10 bg-white/5 p-4 backdrop-blur-2xl"
        >

          <!-- Image -->
          <img
            :src="teamImage"
            alt="Team Collaboration"
            class="rounded-[28px] border border-white/10"
          >

        </div>

        <!-- Floating Stat -->
        <div
          class="absolute -bottom-10 -left-10 hidden rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur-xl lg:block"
        >

          <div class="text-sm text-zinc-400">
            Team Efficiency
          </div>

          <div class="mt-2 text-4xl font-black text-blue-400">
            +87%
          </div>

          <div class="mt-2 text-sm text-emerald-400">
            Productivity Increased
          </div>

        </div>

      </div>

    </div>

  </section>
</template>

<script setup>
import {
  MessageSquare,
  Users,
  Sparkles,
} from 'lucide-vue-next'

import { useReveal } from '../../composables/useReveal'

import teamImage from '../../assets/images/team-collaboration.webp'

useReveal()

const features = [
  {
    title: 'Live Collaboration',

    description:
      'Work together in real-time with instant updates and shared workflows.',

    icon: Users,
  },

  {
    title: 'Smart Communication',

    description:
      'AI-powered conversations and contextual collaboration across teams.',

    icon: MessageSquare,
  },

  {
    title: 'AI Suggestions',

    description:
      'Boost productivity with intelligent recommendations and automation.',

    icon: Sparkles,
  },
]
</script>