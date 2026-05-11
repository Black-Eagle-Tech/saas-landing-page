<template>
  <header class="nav">
    <h1>Demo</h1>
    <a :href="whatsappLink" target="_blank">Contact</a>
  </header>
</template>

<script setup>
const whatsappLink = "https://wa.me/549630170"
</script>

<style>
.nav {
  display: flex;
  justify-content: space-between;
  padding: 20px;
}
</style>
