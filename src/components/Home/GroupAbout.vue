<template>
  <div class="flex gap-5 h-[700px] max-lg:h-auto max-lg:flex-col" ref="itemRef">
    <div class="flex-1">
      <img
        class="w-full h-full max-lg:max-h-[400px] max-lg:w-auto max-lg:mx-auto object-cover rounded-2xl"
        src="https://back.ykatrin.ru/images/photo.8dc59d84.jpg"
      />
    </div>
    <div
      class="p-5 flex flex-col items-center justify-center text-center flex-1 bg-purple-50 rounded-2xl"
    >
      <span class="text-accent">2018</span>
      <div class="my-auto">
        <h2 class="text-4xl font-bold mb-1 max-md:text-2xl">Немного обо мне</h2>
        <span class="text-accent font-light max-sm:text-sm">
          Талантливый кондитер, которая с любовью создает авторские пирожные, торты и эклеры. Каждое
          изделие — это настоящее произведение искусства, где каждая фигурка лепится вручную с
          вниманием к деталям. Я применяю только лучшие техники и тщательно подбираю ингредиенты,
          чтобы радовать вас не только красивыми, но и по-настоящему вкусными десертами. Побалуйте
          себя и своих близких сладким шедевром!</span
        >
      </div>
      <ul class="flex gap-1 items-center">
        <li v-for="(item, index) in 3" :key="index">
          <button
            class="flex items-center justify-center p-2 hover:bg-gray-200 rounded-md transition-all"
          >
            <svg
              class="size-7"
              xmlns="http://www.w3.org/2000/svg"
              x="0px"
              y="0px"
              viewBox="0 0 48 48"
            >
              <path fill="#29b6f6" d="M24 4A20 20 0 1 0 24 44A20 20 0 1 0 24 4Z"></path>
              <path
                fill="#fff"
                d="M33.95,15l-3.746,19.126c0,0-0.161,0.874-1.245,0.874c-0.576,0-0.873-0.274-0.873-0.274l-8.114-6.733 l-3.97-2.001l-5.095-1.355c0,0-0.907-0.262-0.907-1.012c0-0.625,0.933-0.923,0.933-0.923l21.316-8.468 c-0.001-0.001,0.651-0.235,1.126-0.234C33.667,14,34,14.125,34,14.5C34,14.75,33.95,15,33.95,15z"
              ></path>
              <path
                fill="#b0bec5"
                d="M23,30.505l-3.426,3.374c0,0-0.149,0.115-0.348,0.12c-0.069,0.002-0.143-0.009-0.219-0.043 l0.964-5.965L23,30.505z"
              ></path>
              <path
                fill="#cfd8dc"
                d="M29.897,18.196c-0.169-0.22-0.481-0.26-0.701-0.093L16,26c0,0,2.106,5.892,2.427,6.912 c0.322,1.021,0.58,1.045,0.58,1.045l0.964-5.965l9.832-9.096C30.023,18.729,30.064,18.416,29.897,18.196z"
              ></path>
            </svg>
          </button>
        </li>
      </ul>
    </div>
  </div>
</template>
<script lang="ts">
import { useScrollHook } from '@/use/useScrollHook'
import { useEventListener } from '@vueuse/core'
import { defineComponent, ref, VNodeRef } from 'vue'
import { useStore } from 'vuex'

export default defineComponent({
  setup() {
    const store = useStore()
    const itemRef = ref<VNodeRef | null>(null)

    useEventListener('scroll', () => {
      useScrollHook(itemRef, store, -3)
    })

    return {
      itemRef,
    }
  },
})
</script>
