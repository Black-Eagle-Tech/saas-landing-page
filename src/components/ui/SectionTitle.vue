<template>
  <div class="text-center">
    <h2 class="text-4xl font-bold">
      <slot name="title" />
    </h2>

    <p class="mt-4 text-zinc-400">
      <slot name="description" />
    </p>
  </div>
</template>