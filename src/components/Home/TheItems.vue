<template>
  <div class="py-4 bg-white">
    <div class="flex-1">
      <img
        class="h-[320px] max-lg:h-[220px] max-md:h-[300px] rounded-xl object-cover w-full"
        :src="'https://back.ykatrin.ru/images/' + item.img"
      />
    </div>
    <div class="mt-2 flex justify-between w-full px-2 items-center">
      <h2 class="line-clamp-1">{{ item.title }}</h2>
      <button
        @click="open = !open"
        class="py-1 px-3 bg-accentBg rounded-xl hover:text-purple-600 transition-all text-sm font-light"
      >
        Подрбнее
      </button>
    </div>
    <Dialog
      class="sm:!w-[600px] w-full !rounded-3xl !border-none"
      contentClass="!p-0"
      v-model:visible="open"
      @after-hide="close"
      :showHeader="false"
      dismissableMask
      modal
    >
      <div
        @click="open = false"
        class="p-1 bg-white/50 z-20 backdrop-blur-sm transition-all hover:bg-white rounded-full absolute right-3 top-3 cursor-pointer"
      >
        <XIcon color="black" />
      </div>
      <TheModal :item="item" />
    </Dialog>
  </div>
</template>
<script lang="ts">
import { SwiperSlide } from 'swiper/vue'
import { defineComponent, ref } from 'vue'
import TheModal from '../TheModal.vue'
import Dialog from 'primevue/dialog'
import { XIcon } from 'lucide-vue-next'

export default defineComponent({
  props: ['item'],
  setup() {
    const open = ref(false)

    const close = () => {
      document.body.style.paddingRight = '0'
    }

    return {
      open,
      close,
    }
  },
  components: {
    SwiperSlide,
    TheModal,
    Dialog,
    XIcon,
  },
})
</script>
