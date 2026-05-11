<template>
  <section class="relative overflow-hidden py-32">

    <!-- Glow -->
    <div
      class="absolute left-1/2 top-20 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-violet-500/10 blur-[140px]"
    />

    <div class="relative mx-auto grid max-w-7xl items-center gap-24 px-6 lg:grid-cols-2">

      <!-- LEFT -->
      <div>

        <div
          class="inline-flex rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-300"
        >
          Real-Time AI Analytics
        </div>

        <h2 class="mt-8 text-4xl font-black leading-tight md:text-6xl">
          Control every workflow
          <span class="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
            from one dashboard
          </span>
        </h2>

        <p class="mt-8 text-lg leading-relaxed text-zinc-400">
          Monitor productivity, automate operations and track business growth
          through a modern AI-powered workspace built for scaling teams.
        </p>

        <!-- Features -->
        <div class="mt-12 space-y-6">

          <div
            v-for="item in items"
            :key="item.title"
            class="flex items-start gap-4"
          >

            <div
              class="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-violet-400"
            >

              <component
                :is="item.icon"
                class="h-6 w-6"
                stroke-width="1.8"
              />

            </div>

            <div>

              <h3 class="text-lg font-semibold">
                {{ item.title }}
              </h3>

              <p class="mt-2 text-zinc-400">
                {{ item.description }}
              </p>

            </div>

          </div>

        </div>

      </div>

      <!-- RIGHT -->
      <div class="relative animate-floating">

        <!-- Glow -->
        <div
          class="animate-gradient absolute inset-0 animate-glow rounded-[40px] bg-gradient-to-br from-violet-500/20 via-blue-500/20 to-fuchsia-500/20 blur-3xl"
        />

        <!-- Main Dashboard -->
        <div
          class="premium-card spotlight reveal relative overflow-hidden rounded-[36px] border border-white/10 bg-[#0B0B12]/90 shadow-2xl backdrop-blur-2xl"
        >

          <!-- Window Top -->
          <div
            class="flex items-center justify-between border-b border-white/10 px-6 py-5"
          >

            <div class="flex items-center gap-2">

              <div class="h-3 w-3 rounded-full bg-red-400" />
              <div class="h-3 w-3 rounded-full bg-yellow-400" />
              <div class="h-3 w-3 rounded-full bg-green-400" />

            </div>

            <div class="text-sm text-zinc-500">
              FlowPilot Dashboard
            </div>

          </div>

          <!-- Dashboard Layout -->
          <div class="grid grid-cols-1 md:grid-cols-[90px_1fr]">

            <!-- Sidebar -->
            <div
              class="border-b border-white/10 bg-white/[0.02] p-4 md:border-b-0 md:border-r"
            >

              <div class="flex gap-4 md:block md:space-y-4">

                <div
                  class="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-500 text-white shadow-lg shadow-violet-500/20"
                >
                  F
                </div>

                <div
                  v-for="n in 5"
                  :key="n"
                  class="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5"
                >

                  <div class="h-5 w-5 rounded-full bg-white/20" />

                </div>

              </div>

            </div>

            <!-- Main Content -->
            <div class="p-6">

              <!-- Top Stats -->
              <div class="grid gap-4 md:grid-cols-3">

                <div
                  class="rounded-3xl border border-white/10 bg-white/5 p-5"
                >

                  <div class="text-sm text-zinc-500">
                    Revenue
                  </div>

                  <div class="mt-3 text-3xl font-bold">
                    $84.2K
                  </div>

                  <div class="mt-2 text-sm text-emerald-400">
                    +18.2%
                  </div>

                </div>

                <div
                  class="rounded-3xl border border-white/10 bg-white/5 p-5"
                >

                  <div class="text-sm text-zinc-500">
                    Automation Rate
                  </div>

                  <div class="mt-3 text-3xl font-bold">
                    94%
                  </div>

                  <div class="mt-2 text-sm text-blue-400">
                    AI optimized
                  </div>

                </div>

                <div
                  class="rounded-3xl border border-white/10 bg-white/5 p-5"
                >

                  <div class="text-sm text-zinc-500">
                    Active Teams
                  </div>

                  <div class="mt-3 text-3xl font-bold">
                    1,284
                  </div>

                  <div class="mt-2 text-sm text-violet-400">
                    Growing fast
                  </div>

                </div>

              </div>

              <!-- Analytics Image -->
              <div
                class="mt-6 overflow-hidden rounded-[32px] border border-white/10"
              >

                <img
                  :src="analyticsPreview"
                  alt="Analytics Preview"
                  loading="lazy"
                  decoding="async"
                  class="w-full object-cover"
                />

              </div>

              <!-- Bottom -->
              <div class="mt-6 grid gap-6 md:grid-cols-2">

                <!-- Activity -->
                <div
                  class="rounded-[32px] border border-white/10 bg-white/5 p-6"
                >

                  <div class="text-lg font-semibold">
                    Recent Activity
                  </div>

                  <div class="mt-6 space-y-4">

                    <div
                      v-for="activity in activities"
                      :key="activity"
                      class="flex items-center gap-4"
                    >

                      <div
                        class="h-3 w-3 rounded-full bg-violet-400"
                      />

                      <div class="text-sm text-zinc-400">
                        {{ activity }}
                      </div>

                    </div>

                  </div>

                </div>

                <!-- Team Collaboration Image -->
                <div
                  class="overflow-hidden rounded-[32px] border border-white/10"
                >

                  <img
                    :src="teamCollaboration"
                    alt="Team Collaboration"
                    loading="lazy"
                    decoding="async"
                    class="h-full w-full object-cover"
                  />

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  </section>
</template>

<script setup>
import {
  Activity,
  Workflow,
  ShieldCheck,
} from 'lucide-vue-next'

import analyticsPreview from '../../assets/images/analytics-preview.webp'
import teamCollaboration from '../../assets/images/team-collaboration.webp'

const items = [
  {
    title: 'AI Workflow Automation',
    description:
      'Create scalable intelligent automations that reduce manual operations.',
    icon: Workflow,
  },

  {
    title: 'Real-Time Analytics',
    description:
      'Monitor business metrics and productivity insights instantly.',
    icon: Activity,
  },

  {
    title: 'Enterprise Infrastructure',
    description:
      'Secure cloud architecture designed for modern scaling businesses.',
    icon: ShieldCheck,
  },
]

const activities = [
  'AI workflow completed successfully',
  'New automation deployed to marketing',
  'Revenue analytics updated in real time',
  'Team productivity increased by 18%',
]

import { useReveal } from '../../composables/useReveal'

useReveal()
</script>