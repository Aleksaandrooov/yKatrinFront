<template>
  <div>
    <div class="rounded-t-3xl">
      <Swiper
        :scrollbar="{
          hide: true,
        }"
        :autoplay="{
          delay: 3000,
        }"
        :loop="item.imgPanorama.length > 0 ? true : false"
        :modules="modules"
        space-between="5"
      >
        <SwiperSlide v-for="(img, i) in item.imgPanorama" :key="i">
          <img
            loading="lazy"
            class="w-full object-cover h-[340px] max-sm:h-[220px] rounded-3xl pb-3"
            :src="`https://back.ykatrin.ru/images/${img}`"
          />
        </SwiperSlide>
      </Swiper>
    </div>
  </div>
  <div class="p-5 pt-2">
    <div class="flex justify-between items-center mb-2">
      <h2 class="sm:text-lg font-medium">{{ item.title }}</h2>
      <span class="text-sm text-gray-400 text-nowrap">{{ item.Calories }}</span>
    </div>
    <span class="text-sm font-light">{{ item.description }}</span>
  </div>
</template>
<script lang="ts">
import { XCircleIcon } from 'lucide-vue-next'
import { defineComponent, onMounted } from 'vue'
import { SwiperSlide, Swiper } from 'swiper/vue'
import { Scrollbar, Autoplay } from 'swiper/modules'
import Dialog from 'primevue/dialog'
import 'swiper/css/scrollbar'
import 'swiper/css'

export default defineComponent({
  props: ['item'],
  setup() {
    onMounted(() => {
      document.body.style.paddingRight = `${
        window.innerWidth - document.documentElement.clientWidth
      }px`
    })
    return {
      modules: [Scrollbar, Autoplay],
    }
  },
  components: {
    XCircleIcon,
    Dialog,
    Swiper,
    SwiperSlide,
  },
})
</script>
