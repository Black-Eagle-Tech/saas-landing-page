<template>
  <section class="relative overflow-hidden py-32">

    <!-- Glow -->
    <div
      class="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/10 blur-[140px]"
    />

    <div
      class="relative mx-auto grid max-w-7xl items-center gap-20 px-6 lg:grid-cols-2"
    >

      <!-- LEFT -->
      <div class="relative order-2 lg:order-1">

        <!-- Background Glow -->
        <div
          class="animate-gradient absolute inset-0 rounded-full bg-gradient-to-br from-violet-500/20 via-blue-500/20 to-fuchsia-500/20 blur-3xl"
        />

        <!-- Phone Mockup -->
        <div
          class="animate-floating relative mx-auto w-[320px] rounded-[48px] border border-white/10 bg-black/40 p-3 shadow-2xl backdrop-blur-2xl"
        >

          <!-- Dynamic Island -->
          <div
            class="absolute left-1/2 top-4 h-7 w-32 -translate-x-1/2 rounded-full bg-black"
          />

          <!-- Screen -->
          <div class="overflow-hidden rounded-[40px]">

            <img
              :src="mobileApp"
              alt="Mobile App"
              loading="lazy"
              decoding="async"
              class="w-full object-cover"
            />

          </div>

        </div>

        <!-- Floating Card -->
        <div
          class="reveal premium-card spotlight absolute -right-8 top-10 hidden rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur-xl lg:block"
        >

          <div class="text-sm text-zinc-400">
            AI Automation
          </div>

          <div class="mt-2 text-2xl font-bold text-violet-400">
            +84%
          </div>

          <div class="mt-2 text-sm text-emerald-400">
            Increased efficiency
          </div>

        </div>

      </div>

      <!-- RIGHT -->
      <div class="order-1 lg:order-2">

        <div
          class="inline-flex rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-sm text-violet-300"
        >
          Mobile Productivity Platform
        </div>

        <h2 class="mt-8 text-4xl font-black leading-tight md:text-6xl">
          Manage your entire business
          <span class="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
            from anywhere
          </span>
        </h2>

        <p class="mt-8 text-lg leading-relaxed text-zinc-400">
          Access workflows, monitor analytics and collaborate with your team
          directly from your mobile device with our AI-powered mobile platform.
        </p>

        <!-- Features -->
        <div class="mt-12 space-y-6">

          <div
            v-for="feature in features"
            :key="feature.title"
            class="flex items-start gap-4"
          >

            <div
              class="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-violet-400"
            >

              <component
                :is="feature.icon"
                class="h-6 w-6"
                stroke-width="1.8"
              />

            </div>

            <div>

              <h3 class="text-lg font-semibold">
                {{ feature.title }}
              </h3>

              <p class="mt-2 text-zinc-400">
                {{ feature.description }}
              </p>

            </div>

          </div>

        </div>

        <!-- Buttons -->
        <div class="mt-12 flex flex-wrap gap-4">

          <button
            class="glow-violet rounded-2xl bg-violet-600 px-8 py-4 font-semibold transition-all duration-300 hover:scale-105 hover:bg-violet-500"
          >
            Download App
          </button>

          <button
            class="rounded-2xl border border-white/10 bg-white/5 px-8 py-4 font-semibold backdrop-blur transition-all duration-300 hover:border-violet-400 hover:bg-white/10"
          >
            Explore Features
          </button>

        </div>

      </div>

    </div>
  </section>
</template>

<script setup>
import {
  Smartphone,
  BellRing,
  ShieldCheck,
} from 'lucide-vue-next'

import mobileApp from '../../assets/images/mobile-app.webp'

const features = [
  {
    title: 'Real-Time Notifications',
    description:
      'Receive instant AI-powered updates and workflow alerts everywhere.',
    icon: BellRing,
  },

  {
    title: 'Mobile Workspace',
    description:
      'Manage projects, analytics and automations directly from your phone.',
    icon: Smartphone,
  },

  {
    title: 'Enterprise Security',
    description:
      'Advanced encrypted infrastructure designed for mobile productivity.',
    icon: ShieldCheck,
  },
]

import { useReveal } from '../../composables/useReveal'

useReveal()
</script>