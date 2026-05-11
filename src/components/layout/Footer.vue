<template>
  <footer
    class="relative overflow-hidden border-t border-white/10 bg-zinc-950 py-20"
  >

    <!-- Glow -->
    <div
      class="absolute left-1/2 top-0 h-[300px] w-[300px] -translate-x-1/2 rounded-full bg-violet-500/10 blur-[120px]"
    />

    <div class="relative mx-auto max-w-7xl px-6">

      <!-- Top -->
      <div
        class="grid gap-16 border-b border-white/10 pb-16 lg:grid-cols-[1.4fr_1fr_1fr_1fr]"
      >

        <!-- Brand -->
        <div>

          <a
            href="#hero"
            class="flex items-center gap-3"
          >

            <div
              class="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-blue-500 font-black text-white shadow-lg shadow-violet-500/20"
            >
              F
            </div>

            <span class="text-2xl font-bold tracking-tight">
              FlowPilot
            </span>

          </a>

          <p class="mt-8 max-w-md leading-relaxed text-zinc-400">
            Modern AI-powered productivity platform built for scaling teams,
            intelligent automations and real-time collaboration.
          </p>

          <!-- Social -->
          <div class="mt-8 flex items-center gap-4">

            <a
              v-for="social in socials"
              :key="social.label"
              :href="social.href"
              target="_blank"
              class="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-zinc-400 transition-all duration-300 hover:border-violet-500/30 hover:bg-violet-500/10 hover:text-white"
            >

              <component
                :is="social.icon"
                class="h-5 w-5"
              />

            </a>

          </div>

        </div>

        <!-- Product -->
        <div>

          <div class="text-lg font-semibold">
            Product
          </div>

          <div class="mt-6 flex flex-col gap-4">

            <a
              href="#features"
              class="text-zinc-400 transition-all duration-300 hover:text-white"
            >
              Features
            </a>

            <a
              href="#pricing"
              class="text-zinc-400 transition-all duration-300 hover:text-white"
            >
              Pricing
            </a>

            <a
              href="#testimonials"
              class="text-zinc-400 transition-all duration-300 hover:text-white"
            >
              Testimonials
            </a>

            <a
              href="#contact"
              class="text-zinc-400 transition-all duration-300 hover:text-white"
            >
              Contact
            </a>

          </div>

        </div>

        <!-- Resources -->
        <div>

          <div class="text-lg font-semibold">
            Resources
          </div>

          <div class="mt-6 flex flex-col gap-4">

            <a
              href="#"
              class="text-zinc-400 transition-all duration-300 hover:text-white"
            >
              Documentation
            </a>

            <a
              href="#"
              class="text-zinc-400 transition-all duration-300 hover:text-white"
            >
              API Access
            </a>

            <a
              href="#"
              class="text-zinc-400 transition-all duration-300 hover:text-white"
            >
              Integrations
            </a>

            <a
              href="#"
              class="text-zinc-400 transition-all duration-300 hover:text-white"
            >
              Changelog
            </a>

          </div>

        </div>

        <!-- Contact -->
        <div>

          <div class="text-lg font-semibold">
            Contact
          </div>

          <div class="mt-6 space-y-5">

            <a
              href="mailto:hello@flowpilot.ai"
              class="block text-zinc-400 transition-all duration-300 hover:text-white"
            >
              hello@flowpilot.ai
            </a>

            <a
              href="tel:+123456789"
              class="block text-zinc-400 transition-all duration-300 hover:text-white"
            >
              +1 (234) 567-89
            </a>

            <div class="text-zinc-400">
              San Francisco, California
            </div>

          </div>

        </div>

      </div>

      <!-- Bottom -->
      <div
        class="flex flex-col items-center justify-between gap-6 pt-8 text-sm text-zinc-500 md:flex-row"
      >

        <div>
          © 2026 FlowPilot. All rights reserved.
        </div>

        <div class="flex items-center gap-6">

          <a
            href="#"
            class="transition-all duration-300 hover:text-white"
          >
            Privacy Policy
          </a>

          <a
            href="#"
            class="transition-all duration-300 hover:text-white"
          >
            Terms of Service
          </a>

        </div>

      </div>

    </div>

  </footer>
</template>

<script setup>
import {
  Github,
  Twitter,
  Linkedin,
  Instagram,
} from 'lucide-vue-next'

const socials = [
  {
    label: 'Twitter',
    icon: Twitter,
    href: '#',
  },

  {
    label: 'LinkedIn',
    icon: Linkedin,
    href: '#',
  },

  {
    label: 'Instagram',
    icon: Instagram,
    href: '#',
  },

  {
    label: 'GitHub',
    icon: Github,
    href: '#',
  },
]
</script>