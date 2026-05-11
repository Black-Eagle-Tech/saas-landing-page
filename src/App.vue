<template>
  <MainLayout>

    <HeroSection />

    <LogoCloud />

    <FeaturesSection />

    <DashboardShowcase />

    <StatsSection />

    <TeamCollaboration />

    <PricingSection />

    <TestimonialsSection />

    <CTASection />

    <Footer />

  </MainLayout>
</template>

<script setup>
import MainLayout from './layouts/MainLayout.vue'

import HeroSection from './components/sections/HeroSection.vue'

import LogoCloud from './components/sections/LogoCloud.vue'

import FeaturesSection from './components/sections/FeaturesSection.vue'

import DashboardShowcase from './components/sections/DashboardShowcase.vue'

import StatsSection from './components/sections/StatsSection.vue'

import TeamCollaboration from './components/sections/TeamCollaboration.vue'

import PricingSection from './components/sections/PricingSection.vue'

import TestimonialsSection from './components/sections/TestimonialsSection.vue'

import CTASection from './components/sections/CTASection.vue'

import Footer from './components/layout/Footer.vue'

import {
  onMounted,
} from 'vue'

onMounted(() => {
  setTimeout(() => {
    window.scrollTo(0, 0)
  }, 50)
})
</script>