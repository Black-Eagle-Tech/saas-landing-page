<template>
  <section id="pricing" class="relative overflow-hidden py-32">

    <!-- Background Glow -->
    <div
      class="absolute left-1/2 top-20 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-violet-500/10 blur-[140px]"
    />

    <div class="relative mx-auto max-w-7xl px-6">

      <!-- Header -->
      <div class="mx-auto max-w-3xl text-center">

        <div
          class="inline-flex rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-sm text-violet-300"
        >
          Flexible Pricing
        </div>

        <h2 class="mt-8 text-4xl font-black leading-tight md:text-6xl">
          Simple pricing for
          <span class="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
            modern businesses
          </span>
        </h2>

        <p class="mt-8 text-lg leading-relaxed text-zinc-400">
          Choose the perfect plan to scale your productivity, automate workflows
          and empower your team with AI-driven collaboration.
        </p>

      </div>

      <!-- Pricing Grid -->
      <div class="mt-24 grid gap-8 xl:grid-cols-3">

        <TiltCard
          v-for="plan in plans"
          :key="plan.name"
        >

          <!-- Pricing Card -->
          <div
            class="reveal premium-card spotlight relative rounded-[36px] border border-white/10 bg-white/5 p-10 backdrop-blur-xl"
            :class="plan.popular
              ? 'scale-[1.03] border-violet-500/30 bg-violet-500/10'
              : ''"
          >

            <!-- Popular Badge -->
            <div
              v-if="plan.popular"
              class="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-violet-500 to-blue-500 px-5 py-2 text-sm font-semibold"
            >
              Most Popular
            </div>

            <!-- Plan Name -->
            <div class="text-2xl font-bold">
              {{ plan.name }}
            </div>

            <!-- Price -->
            <div class="mt-6 flex items-end gap-2">

              <div class="text-6xl font-black">
                ${{ plan.price }}
              </div>

              <div class="pb-2 text-zinc-400">
                /month
              </div>

            </div>

            <!-- Description -->
            <p class="mt-5 text-zinc-400">
              {{ plan.description }}
            </p>

            <!-- Features -->
            <div class="mt-10 space-y-4">

              <div
                v-for="feature in plan.features"
                :key="feature"
                class="flex items-center gap-3"
              >

                <div
                  class="flex h-6 w-6 items-center justify-center rounded-full bg-violet-500/10 text-violet-400"
                >
                  <Check
                    class="h-4 w-4"
                    stroke-width="2.5"
                  />
                </div>

                <span class="text-zinc-300">
                  {{ feature }}
                </span>

              </div>

            </div>

            <!-- CTA -->
            <button
              class="mt-10 w-full rounded-2xl py-4 text-lg font-semibold transition-all duration-300"
              :class="plan.popular
                ? 'glow-violet bg-gradient-to-r from-violet-600 to-blue-500 text-white shadow-lg shadow-violet-500/20 hover:scale-[1.02]'
                : 'border border-white/10 bg-white/5 text-white hover:border-violet-500/30 hover:bg-white/10'"
            >
              Get Started
            </button>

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
import { Check } from 'lucide-vue-next'

import { useReveal } from '../../composables/useReveal'

import TiltCard from '../ui/TiltCard.vue'

useReveal()

const plans = [
  {
    name: 'Starter',

    description:
      'Perfect for small teams getting started with AI productivity.',

    price: '19',

    popular: false,

    features: [
      'Up to 5 team members',
      'Basic AI automation',
      'Real-time analytics',
      'Workflow templates',
      'Email support',
    ],
  },

  {
    name: 'Pro',

    description:
      'Advanced collaboration and automation for scaling businesses.',

    price: '49',

    popular: true,

    features: [
      'Unlimited team members',
      'Advanced AI workflows',
      'Custom dashboards',
      'Priority support',
      'Advanced analytics',
      'Team permissions',
    ],
  },

  {
    name: 'Enterprise',

    description:
      'Enterprise-grade infrastructure for large organizations.',

    price: '99',

    popular: false,

    features: [
      'Dedicated infrastructure',
      'Enterprise security',
      'Custom integrations',
      'Dedicated account manager',
      '24/7 premium support',
      'Advanced compliance',
    ],
  },
]
</script>