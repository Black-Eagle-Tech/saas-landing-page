<template>
  <section id="features" class="relative overflow-hidden py-32">

    <!-- Background Glow -->
    <div
      class="absolute left-0 top-20 h-[300px] w-[300px] rounded-full bg-violet-500/10 blur-[120px]"
    />

    <div
      class="absolute bottom-0 right-0 h-[300px] w-[300px] rounded-full bg-blue-500/10 blur-[120px]"
    />

    <div class="relative mx-auto max-w-7xl px-6">

      <!-- Section Header -->
      <div class="mx-auto max-w-3xl text-center">

        <div
          class="inline-flex rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-sm text-violet-300"
        >
          Powerful Features
        </div>

        <h2 class="mt-8 text-4xl font-black leading-tight md:text-6xl">
          Everything your team needs
          <span class="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
            to scale faster
          </span>
        </h2>

        <p class="mt-8 text-lg leading-relaxed text-zinc-400">
          Streamline operations, automate repetitive tasks and unlock
          productivity with AI-powered collaboration tools.
        </p>

      </div>

      <!-- Features Grid -->
      <div class="mt-24 grid gap-6 md:grid-cols-2 xl:grid-cols-3">

        <!-- Card -->
         
        <TiltCard
            v-for="feature in features"
            :key="feature.title"
        >

        <div
            class="reveal premium-card spotlight rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
        >

        <!-- Icon -->
        <div
            class="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 to-blue-500/20 text-violet-300"
        >

            <component
                :is="feature.icon"
                class="h-8 w-8"
            />

        </div>

        <!-- Title -->
        <h3 class="mt-8 text-2xl font-bold">
            {{ feature.title }}
        </h3>

        <!-- Description -->
        <p class="mt-4 leading-relaxed text-zinc-400">
            {{ feature.description }}
        </p>

        </div>
      </TiltCard>

      </div>

    </div>
  </section>
</template>

<script setup>
import {
  Bot,
  BarChart3,
  Users,
  FileText,
  Workflow,
  ShieldCheck,
} from 'lucide-vue-next'

const features = [
  {
    title: 'AI Automation',
    description:
      'Automate repetitive workflows and eliminate manual operations with intelligent AI-powered actions.',
    icon: Bot,
  },

  {
    title: 'Smart Analytics',
    description:
      'Track performance metrics and gain actionable insights with advanced real-time analytics.',
    icon: BarChart3,
  },

  {
    title: 'Team Collaboration',
    description:
      'Collaborate seamlessly across teams with shared workspaces and real-time communication.',
    icon: Users,
  },

  {
    title: 'Real-time Reports',
    description:
      'Generate instant reports and monitor business growth through dynamic dashboards.',
    icon: FileText,
  },

  {
    title: 'Workflow Builder',
    description:
      'Create scalable automations visually with a flexible drag-and-drop workflow system.',
    icon: Workflow,
  },

  {
    title: 'Enterprise Security',
    description:
      'Protect your business with enterprise-grade infrastructure and secure cloud synchronization.',
    icon: ShieldCheck,
  },
]

import { useReveal } from '../../composables/useReveal'

useReveal()

import TiltCard from '../ui/TiltCard.vue'
</script>