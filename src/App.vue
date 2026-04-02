<script setup>

</script>
<template>
  <header class="fixed top-0 left-0 w-full z-50  ">
    <div class="relative bg-[#020e17] text-white h-16 flex items-center px-35">

      <img 
        src="https://www.infyniq.in/assets/logo-f5Qp-L4f.svg"
        class="h-12"
      >

      <ul class="hidden md:flex space-x-8 mx-auto gap-5 ">
        <li class="hover:text-gray-300 cursor-pointer">Home</li>
        <li class="hover:text-gray-300 cursor-pointer">About</li>
        <li class="hover:text-gray-300 cursor-pointer">Services</li>
        <li class="hover:text-gray-300 cursor-pointer">Our Work</li>
        <li class="hover:text-gray-300 cursor-pointer">Contact Us</li>
      </ul>

     <button class="bg-blue-800 px-4 py-2 rounded px-5 mr-1 cursor-pointer">
        <span>Let's Talk</span>
        <span> ↗ </span>
      </button>

      <button @click="toggleMenu" class="md:hidden ml-auto text-2xl">
        ☰
      </button>

    </div>

    <div class="bg-[#020e17] text-white flex flex-col items-center space-y-4 py-4 md:hidden">
      <li>Home</li>
      <li>About</li>
      <li>Services</li>
      <li>Contact Us</li>
      <button class="bg-blue-800 px-4 py-2 rounded">
        <span>Lets Talk</span>
        <span>↗</span>
      </button>
    </div>
  </header>

  <div class="mt-16">
    <RouterView />
  </div>
</template>

<script>
export default {
  data() {
    return {
      isOpen: false
    }
  },
  methods: {
    toggleMenu() {
      this.isOpen = !this.isOpen;
    }
  }
}
</script>