<template>
  <section id="contact" class="relative overflow-hidden py-32">

    <!-- Background Glow -->
    <div
      class="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/20 blur-[160px]"
    />

    <div class="relative mx-auto max-w-7xl px-6">

      <!-- CTA Container -->
      <div
        class="reveal premium-card spotlight relative overflow-hidden rounded-[40px] border border-white/10 bg-white/5 px-8 py-20 backdrop-blur-2xl md:px-16"
      >

        <!-- Gradient Overlay -->
        <div
          class="animate-gradient absolute inset-0 bg-gradient-to-br from-violet-500/10 via-fuchsia-500/10 to-blue-500/10"
        />
        <!-- Top Glow -->
        <div
          class="absolute -top-20 left-1/2 h-[300px] w-[300px] -translate-x-1/2 rounded-full bg-violet-500/20 blur-[120px]"
        />

        <!-- Content -->
        <div class="relative mx-auto max-w-4xl text-center">

          <!-- Badge -->
          <div
            class="inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-5 py-2 text-sm text-violet-300"
          >

            <span class="h-2 w-2 rounded-full bg-violet-400" />

            AI Productivity Platform

          </div>

          <!-- Title -->
          <h2 class="mt-10 text-4xl font-black leading-tight sm:text-5xl md:text-6xl xl:text-7xl">
            Start scaling your business
            <span class="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
              with AI today
            </span>
          </h2>

          <!-- Description -->
          <p class="mx-auto mt-8 max-w-3xl text-base leading-relaxed text-zinc-400 sm:text-lg md:text-xl">
            Automate workflows, empower your team and unlock modern productivity
            with a powerful AI-driven collaboration platform.
          </p>

          <!-- Buttons -->
          <div class="mt-12 flex flex-wrap items-center justify-center gap-5">

            <!-- Primary -->
            <MagneticButton>

              <button
                class="glow-violet rounded-2xl bg-gradient-to-r from-violet-600 to-blue-500 px-8 py-5 text-lg font-semibold text-white shadow-2xl shadow-violet-500/20 transition-all duration-300 hover:scale-105"
              >
                Start Free Trial
              </button>

            </MagneticButton>

            <!-- Secondary -->
            <MagneticButton>

              <button
                class="rounded-2xl border border-white/10 bg-white/5 px-8 py-5 text-lg font-semibold text-white backdrop-blur transition-all duration-300 hover:border-violet-500/30 hover:bg-white/10"
              >
                Schedule Demo
              </button>

            </MagneticButton>

          </div>

          <!-- Trust Badges -->
          <div class="mt-16 flex flex-wrap items-center justify-center gap-10">

            <div class="flex items-center gap-3">

              <div
                class="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400"
              >
                ✓
              </div>

              <div class="text-left">

                <div class="font-semibold">
                  14-Day Free Trial
                </div>

                <div class="text-sm text-zinc-500">
                  No credit card required
                </div>

              </div>

            </div>

            <div class="flex items-center gap-3">

              <div
                class="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400"
              >
                ✓
              </div>

              <div class="text-left">

                <div class="font-semibold">
                  Enterprise Security
                </div>

                <div class="text-sm text-zinc-500">
                  Bank-grade protection
                </div>

              </div>

            </div>

            <div class="flex items-center gap-3">

              <div
                class="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400"
              >
                ✓
              </div>

              <div class="text-left">

                <div class="font-semibold">
                  24/7 Support
                </div>

                <div class="text-sm text-zinc-500">
                  Dedicated customer success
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
import { useReveal } from '../../composables/useReveal'
import MagneticButton from '../ui/MagneticButton.vue'

useReveal()
</script>