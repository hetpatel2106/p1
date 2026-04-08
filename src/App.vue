<script setup>
import { ref } from 'vue'

const menuOpen = ref(false)
const toggleMenu = () => { menuOpen.value = !menuOpen.value }
</script>

<template>
  <header class="absolute top-0 left-0 right-0 z-50 bg-[#020e17]">

    <!-- Navbar -->
    <div class="h-20 flex items-center justify-between px-6 md:px-5 xl:px-15  mx-auto w-full max-w-[1366px] ">

      <!-- Logo -->
       <div class="">
      <img
        src="https://www.infyniq.in/assets/logo-f5Qp-L4f.svg"
        class="h-15  w-auto flex-shrink-0"
        alt="Infyniq Logo"
      >
      </div>
      
      <!-- Desktop Links -->
      <ul class="hidden md:flex space-x-[40px] text-xl text-[#89939E]">
        <li class="hover:text-white text-white cursor-pointer transition-colors whitespace-nowrap">Home</li>
        <li class="hover:text-white cursor-pointer transition-colors whitespace-nowrap">About</li>
        <li class="hover:text-white cursor-pointer transition-colors whitespace-nowrap">Services</li>
        <li class="hover:text-white cursor-pointer transition-colors whitespace-nowrap">Our Work</li>
        <li class="hover:text-white cursor-pointer transition-colors whitespace-nowrap">Contact Us</li>
      </ul>

      <!-- Desktop Button -->
      <button class="hidden md:flex items-center gap-2 bg-blue-700 hover:bg-blue-600 px-10 py-3 rounded-xl text-sm font-semibold cursor-pointer transition-colors text-white flex-shrink-0 ">
        <span class="text-[17px]">Let's Talk</span>
        <span>↗</span>
      </button>

      <!-- Hamburger -->
      <button
        @click="toggleMenu"
        class="md:hidden flex items-center justify-center w-11 h-11 bg-blue-700 hover:bg-blue-600 rounded-lg cursor-pointer transition-colors"
        aria-label="Toggle menu"
      >
        <span v-if="!menuOpen" class="text-black text-2xl leading-none">☰</span>
        <span v-else class="text-black text-2xl leading-none">✕</span>
      </button>

    </div>

    <!-- Mobile Menu -->
    <div
      v-show="menuOpen"
      class="md:hidden fixed inset- top-20 bg-white text-black w-full h-[calc(100vh-4rem)] overflow-y-auto border-t-0 border-blue-700 z-50"
    >
      <ul class="list-none m-0 mt-40 p-0">
        <li class="border-b border-blue-900">
          <a href="#home" @click="menuOpen = false"
            class="flex items-center justify-center gap-4 px-6 py-4 text-base font-semibold hover:bg-blue-900 transition-colors cursor-pointer no-underline text-black">
            <span class="text-2xl text-blue-700">Home</span>
          </a>
        </li>
        <li class="border-b border-blue-900">
          <a href="#about" @click="menuOpen = false"
            class="flex items-center justify-center gap-4 px-6 py-4 text-base font-semibold hover:bg-blue-900 transition-colors cursor-pointer no-underline text-black">
            <span class="text-2xl">About</span>
          </a>
        </li>
        <li class="border-b border-blue-900">
          <a href="#services" @click="menuOpen = false"
            class="flex items-center justify-center gap-4 px-6 py-4 text-base font-semibold hover:bg-blue-900 transition-colors cursor-pointer no-underline text-black">
            <span class="text-2xl">Services</span>
           
          </a>
        </li>
        <li class="border-b border-blue-900">
          <a href="#work" @click="menuOpen = false"
            class="flex items-center justify-center gap-4 px-6 py-4 text-base font-semibold hover:bg-blue-900 transition-colors cursor-pointer no-underline text-black">
            <span class="text-2xl">Our Work</span>
          </a>
        </li>
        <li class="border-b border-blue-900">
          <a href="#contact" @click="menuOpen = false"
            class="flex items-center justify-center gap-4 px-6 py-4 text-base font-semibold hover:bg-blue-900 transition-colors cursor-pointer no-underline text-black">
            <span class="text-2xl">Contact Us</span>
          </a>
        </li>
        <li class="px-6 py-5">
          <button class="w-full flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-600 px-6 py-4 rounded-xl text-base font-bold cursor-pointer transition-colors text-black">
            <span class="text-2xl text-white" >Let's Talk</span>
            <span class="text-lg">↗</span>
          </button>
        </li>
      </ul>
    </div>

    <!-- <div class="relative z-10 container mx-auto max-w-[1206px] px-[20px] mt-100">
      <div class="relative w-full h-auto md:h-[500px] lg:h-[520px] rounded-[12px] md:rounded-[20px] overflow-hidden shadow-2xl">
      <video src="C:\vue\p1\src\assets\2-BAYU5qqe.mp4" class="w-full h-full object-cover" autoplay loop playsinline></video>
      <button class="absolute bottom-4 right-4 bg-black/60 text-white px-3 py-2 rounded-full backdrop-blur-sm hover:bg-black/80 transition">Unmute</button>
      </div>
    </div> -->
  </header>
  <div class="mt-16">
    <RouterView />
  </div>




 
</template>

<style scoped>
</style>