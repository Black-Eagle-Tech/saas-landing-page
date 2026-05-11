<template>
  <div>

    <!-- HEADER -->
    <header
      :class="[
        'fixed left-0 top-0 z-50 w-full transition-all duration-500',
        scrolled
          ? 'border-b border-white/10 bg-zinc-950/70 backdrop-blur-2xl'
          : 'bg-transparent',
      ]"
    >

      <div class="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        <!-- Logo -->
        <a
          href="#"
          class="flex items-center gap-3"
        >

          <div
            class="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-blue-500 text-lg font-black shadow-lg shadow-violet-500/20"
          >
            F
          </div>

          <div class="text-xl font-black tracking-tight">
            FlowPilot
          </div>

        </a>

        <!-- Desktop Nav -->
        <nav class="hidden items-center gap-10 lg:flex">

          <a
            v-for="item in navItems"
            :key="item.label"
            :href="item.href"
            class="text-sm font-medium text-zinc-400 transition-all duration-300 hover:text-white"
          >
            {{ item.label }}
          </a>

        </nav>

        <!-- Desktop Buttons -->
        <div class="hidden items-center gap-4 lg:flex">

          <button
            class="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold backdrop-blur transition-all duration-300 hover:border-violet-500/30 hover:bg-white/10"
          >
            Login
          </button>

          <button
            class="glow-violet rounded-2xl bg-gradient-to-r from-violet-600 to-blue-500 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:scale-105"
          >
            Start Free Trial
          </button>

        </div>

      </div>

    </header>

    <!-- MOBILE TOGGLE -->
    <button
      class="fixed right-6 top-5 z-[10002] flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-zinc-900/80 backdrop-blur-xl transition-all duration-300 lg:hidden"
      @click="mobileOpen = !mobileOpen"
    >

      <div class="relative h-5 w-6">

        <!-- Top -->
        <span
          :class="[
            'absolute left-0 top-0 h-[2px] w-full rounded-full bg-white transition-all duration-300',
            mobileOpen ? 'translate-y-[9px] rotate-45' : '',
          ]"
        />

        <!-- Middle -->
        <span
          :class="[
            'absolute left-0 top-[9px] h-[2px] w-full rounded-full bg-white transition-all duration-300',
            mobileOpen ? 'opacity-0' : '',
          ]"
        />

        <!-- Bottom -->
        <span
          :class="[
            'absolute bottom-0 left-0 h-[2px] w-full rounded-full bg-white transition-all duration-300',
            mobileOpen ? '-translate-y-[9px] -rotate-45' : '',
          ]"
        />

      </div>

    </button>

    <!-- MOBILE MENU -->
    <transition name="mobile-menu">

      <div
        v-if="mobileOpen"
        class="fixed inset-0 z-[10000] flex flex-col overflow-hidden bg-zinc-950 lg:hidden"
      >

        <!-- Background Glow -->
        <div
          class="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/20 blur-[140px]"
        />

        <!-- Content -->
        <div class="relative flex flex-1 flex-col items-center justify-center gap-10 px-6">

          <a
            v-for="item in navItems"
            :key="item.label"
            :href="item.href"
            class="text-4xl font-black tracking-tight text-white transition-all duration-300 hover:text-violet-400"
            @click="closeMenu"
          >
            {{ item.label }}
          </a>

        </div>

        <!-- CTA -->
        <div class="relative p-6">

          <button
            class="glow-violet w-full rounded-2xl bg-gradient-to-r from-violet-600 to-blue-500 py-5 text-lg font-semibold text-white"
          >
            Start Free Trial
          </button>

        </div>

      </div>

    </transition>

  </div>
</template>

<script setup>
import {
  watch,
  onMounted,
  onUnmounted,
  ref,
} from 'vue'

const scrolled = ref(false)

const mobileOpen = ref(false)

const navItems = [
  {
    label: 'Features',
    href: '#features',
  },

  {
    label: 'Pricing',
    href: '#pricing',
  },

  {
    label: 'Testimonials',
    href: '#testimonials',
  },

  {
    label: 'Contact',
    href: '#contact',
  },
]

const handleScroll = () => {
  scrolled.value = window.scrollY > 20
}

const closeMenu = () => {
  mobileOpen.value = false
}

watch(mobileOpen, (value) => {
  document.body.style.overflow = value
    ? 'hidden'
    : ''
})

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)

  document.body.style.overflow = ''
})
</script>

<style scoped>
.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition:
    opacity 0.35s ease,
    transform 0.35s ease;
}

.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
  transform: scale(1.03);
}
</style>