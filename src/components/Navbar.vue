<template>
  <nav class="fixed w-full top-0 z-50 bg-pink-100 shadow-md">
    <div class="container mx-auto flex justify-between items-center p-4">
      <h1 class="text-xl font-bold text-pink-600">Portfolio Intan</h1>
      <ul class="flex space-x-6 font-medium">
        <li><RouterLink to="/" class="hover:text-pink-600">Home</RouterLink></li>
        <li><RouterLink to="/about" class="hover:text-pink-600">About</RouterLink></li>
        <li><RouterLink to="/portfolio" class="hover:text-pink-600">Portfolio</RouterLink></li>
        <li><RouterLink to="/contact" class="hover:text-pink-600">Contact</RouterLink></li>
      </ul>
    </div>
  </nav>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>
