<template>
  <section
    id="hero"
    class="relative overflow-hidden py-24 lg:py-36"
  >

    <!-- Background Glow -->
    <div
      class="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-violet-600/20 blur-[120px]"
    />

    <div
      class="absolute right-0 top-40 h-[300px] w-[300px] rounded-full bg-blue-500/10 blur-[120px]"
    />

    <!-- Grid Overlay -->
    <div
      class="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:80px_80px]"
    />

    <div
      class="relative mx-auto grid max-w-7xl items-center gap-20 px-6 lg:grid-cols-2"
    >

      <!-- LEFT -->
      <div class="reveal">

        <!-- Badge -->
        <div
          class="inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-sm text-violet-300 backdrop-blur"
        >

          <span class="h-2 w-2 rounded-full bg-violet-400" />

          AI-Powered Workflow Automation

        </div>

        <!-- Heading -->
        <h1
          class="mt-8 text-4xl font-black leading-tight tracking-tight sm:text-5xl md:text-6xl xl:text-7xl"
        >
          Scale your team

          <span
            class="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent"
          >
            productivity
          </span>

          with intelligent automation.
        </h1>

        <!-- Description -->
        <p
          class="mt-8 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg md:text-xl"
        >
          Manage projects, automate workflows and collaborate with your entire
          team in one modern AI-powered workspace.
        </p>

        <!-- Buttons -->
        <div class="mt-10 flex flex-wrap gap-4">

          <MagneticButton>

            <a
              href="#pricing"
              class="group glow-violet inline-flex rounded-2xl bg-violet-600 px-8 py-4 font-semibold transition-all duration-300 hover:scale-105 hover:bg-violet-500"
            >
              Start Free Trial
            </a>

          </MagneticButton>

          <MagneticButton>

            <button
              class="rounded-2xl border border-white/10 bg-white/5 px-8 py-4 font-semibold backdrop-blur transition-all duration-300 hover:border-violet-400 hover:bg-white/10"
              @click="showDemo = true"
            >
              Watch Demo
            </button>

          </MagneticButton>

        </div>

        <!-- Social Proof -->
        <div class="mt-14 flex flex-wrap items-center gap-10">

          <div>

            <div class="text-3xl font-bold">
              <AnimatedCounter
                :end="50"
                suffix="K+"
              />
            </div>

            <div class="text-sm text-zinc-500">
              Active Users
            </div>

          </div>

          <div>

            <div class="text-3xl font-bold">
              <AnimatedCounter
                :end="99.9"
                :decimals="1"
                suffix="%"
              />
            </div>

            <div class="text-sm text-zinc-500">
              Platform Uptime
            </div>

          </div>

          <div>

            <div class="text-3xl font-bold">
              <AnimatedCounter
                :end="4.9"
                :decimals="1"
                suffix="/5"
              />
            </div>

            <div class="text-sm text-zinc-500">
              Customer Rating
            </div>

          </div>

        </div>

      </div>

      <!-- RIGHT -->
      <div class="reveal relative mx-auto max-w-xl animate-floating lg:max-w-none">

        <!-- Glow -->
        <div
          class="animate-gradient absolute inset-0 animate-glow rounded-[40px] bg-gradient-to-br from-violet-500/20 via-blue-500/20 to-fuchsia-500/20 blur-3xl"
        />

        <!-- Main Dashboard -->
        <div
          class="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-4 shadow-2xl backdrop-blur-xl"
        >

          <!-- Fake Top Bar -->
          <div
            class="mb-4 flex items-center gap-2 border-b border-white/10 pb-4"
          >

            <div class="h-3 w-3 rounded-full bg-red-400" />
            <div class="h-3 w-3 rounded-full bg-yellow-400" />
            <div class="h-3 w-3 rounded-full bg-green-400" />

          </div>

          <!-- Dashboard Image -->
          <div class="overflow-hidden rounded-2xl">

            <img
              :src="heroDashboard"
              alt="FlowPilot Dashboard"
              loading="lazy"
              decoding="async"
              class="aspect-[16/10] w-full object-cover"
            />

          </div>

        </div>

        <!-- Floating Card -->
        <div
          class="absolute -bottom-10 -left-10 hidden rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur-xl lg:block"
        >

          <div class="text-sm text-zinc-400">
            Productivity Growth
          </div>

          <div class="mt-2 text-4xl font-bold text-violet-400">
            +120%
          </div>

          <div class="mt-2 text-sm text-emerald-400">
            ↑ Increased this month
          </div>

        </div>

      </div>

    </div>

    <!-- Modal -->
    <DemoModal
      :open="showDemo"
      @close="showDemo = false"
    />

  </section>
</template>

<script setup>
import { ref } from 'vue'

import DemoModal from '../ui/DemoModal.vue'

import heroDashboard from '../../assets/images/hero-dashboard.webp'

const showDemo = ref(false)

import { useReveal } from '../../composables/useReveal'

useReveal()

import MagneticButton from '../ui/MagneticButton.vue'
import AnimatedCounter from '../ui/AnimatedCounter.vue'
</script>