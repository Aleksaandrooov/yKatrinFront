<template>
  <div class="w-full p-4 max-sm:p-0 pb-0">
    <div class="flex gap-1">
      <Skeleton class="!w-16" />
    </div>
    <div class="flex flex-col items-center gap-2 mb-5">
      <Skeleton class="!h-14 !w-72 max-sm:!w-44 max-sm:!h-10" />
      <Skeleton class="!w-32" />
      <Skeleton
        class="lg:!h-[550px] object-cover max-lg:!h-[450px] max-md:!h-[350px] max-sm:!h-[200px] my-auto mt-2 !rounded-2xl"
      />
    </div>
  </div>
</template>
<script lang="ts">
import { Skeleton } from 'primevue'
import { defineComponent } from 'vue'

export default defineComponent({
  components: {
    Skeleton,
  },
})
</script>
