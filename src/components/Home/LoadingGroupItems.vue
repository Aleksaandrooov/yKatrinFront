<template>
  <div
    v-for="(_, i) in 2"
    class="grid grid-cols-4 max-md:grid-cols-1 max-[1300px]:grid-cols-3 gap-5 max-md:gap-0 border-b-purple-100 border-b last:border-b-0 py-5 max-lg:h-[310px] max-lg:last:h-[307px] h-[390px] last:h-[387px] max-md:last:h-[387px] max-md:h-[390px]"
  >
    <div class="flex flex-col justify-center items-center">
      <Skeleton class="!w-40 !h-16 mb-2 max-lg:!w-32 max-lg:!h-12" />
      <Skeleton class="!w-50 !h-28 max-lg:!w-48 max-lg:!h-24 max-md:!h-12 max-md:!w-80" />
    </div>
    <Skeleton
      v-for="(_, index) in 3"
      :key="index"
      :class="[
        '!h-full',
        { '-order-1': i % 2 !== 0 },
        { hidden: index === 2 && media },
        { hidden: index === 1 && media2 },
      ]"
    />
  </div>
</template>
<script lang="ts">
import { useMediaQuery } from '@vueuse/core'
import { Skeleton } from 'primevue'
import { defineComponent } from 'vue'

export default defineComponent({
  setup() {
    const media = useMediaQuery('(max-width: 1300px)')
    const media2 = useMediaQuery('(max-width: 768px)')

    return {
      media,
      media2,
    }
  },
  components: {
    Skeleton,
  },
})
</script>
