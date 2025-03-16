<template>
  <div
    ref="itemRef"
    class="bg-white z-50 fixed left-0 right-0 bottom-0 top-0 flex justify-center items-center opacity-0 pointer-events-none"
  >
    <LoaderIcon class="animate-spin size-8 text-purple-600" />
  </div>
</template>
<script lang="ts">
import { computed, defineComponent, ref, watch } from 'vue'
import { useStore } from 'vuex'
import { gsap } from 'gsap'
import { LoaderIcon } from 'lucide-vue-next'

export default defineComponent({
  setup() {
    const store = useStore()
    const itemRef = ref()

    const loading = computed(() => store.getters['getLoading'])

    watch(loading, () => {
      gsap.to(itemRef.value, {
        opacity: loading.value ? 1 : 0,
        pointerEvents: loading.value ? 'auto' : 'none',
        duration: 0.15,
        delay: !loading.value ? 0.4 : 0,
      })
    })

    return {
      loading,
      itemRef,
    }
  },
  components: {
    LoaderIcon,
  },
})
</script>
