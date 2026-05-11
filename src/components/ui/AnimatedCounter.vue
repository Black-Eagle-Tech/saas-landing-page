<template>
  <span>
    {{ displayValue }}{{ suffix }}
  </span>
</template>

<script setup>
import {
  ref,
  onMounted,
} from 'vue'

const props = defineProps({
  end: {
    type: Number,
    required: true,
  },

  duration: {
    type: Number,
    default: 1800,
  },

  decimals: {
    type: Number,
    default: 0,
  },

  suffix: {
    type: String,
    default: '',
  },
})

const displayValue = ref(0)

onMounted(() => {
  const startTime = performance.now()

  const animate = currentTime => {
    const progress = Math.min(
      (currentTime - startTime) / props.duration,
      1,
    )

    const value = progress * props.end

    displayValue.value = Number(
      value.toFixed(props.decimals),
    )

    if (progress < 1) {
      requestAnimationFrame(animate)
    }
  }

  requestAnimationFrame(animate)
})
</script>