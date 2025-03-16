<template>
  <Swiper
    class="w-full max-[1300px]:!col-span-2 max-md:!col-span-1"
    :style="`grid-column: span ${lengthItem} / span ${lengthItem}`"
    space-between="20"
    :class="{ '-order-1': id % 2 !== 1 }"
    :loop="items.length > 0 ? true : false"
    :scrollbar="{
      hide: true,
    }"
    :autoplay="{
      delay: 3000,
      reverseDirection: id % 2 !== 1 ? true : false,
    }"
    :breakpoints="{
      0: {
        slidesPerView: 1,
      },
      768: {
        slidesPerView: 2,
      },
      1300: {
        slidesPerView: lengthItem,
      },
    }"
    :modules="modules"
  >
    <SwiperSlide v-for="item in items" :key="item.id" class="swiper">
      <TheItems :item="item" />
    </SwiperSlide>
  </Swiper>
</template>
<script lang="ts">
import { computed, defineComponent } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Scrollbar, Autoplay } from 'swiper/modules'
import { categoryAndProductInterface } from './dto'
import TheItems from './TheItems.vue'
import 'swiper/css/scrollbar'
import 'swiper/css'

export default defineComponent({
  props: ['id', 'items'],
  setup(props: { items: categoryAndProductInterface['product']; id: number }) {
    const lengthItem = computed(() => (props.items.length >= 3 ? 3 : props.items.length))

    return {
      modules: [Scrollbar, Autoplay],
      lengthItem,
      id: props.id,
    }
  },
  components: {
    Swiper,
    SwiperSlide,
    TheItems,
  },
})
</script>
