<template>
  <TheContainer>
    <SwiperPreview />
    <div class="flex flex-col gap-5 max-md:m-0 m-5 mt-5 max-md:mb-5 mb-10">
      <GroupItems
        v-if="GroupItems.length"
        v-for="item in GroupItems.filter((_, i) => i <= (GroupItems.length - 1) / 2)"
        :key="item.id"
        :item="item"
      />
      <LoadingGroupItems v-else />
    </div>
    <GroupInformation />
    <div class="flex flex-col gap-5 m-5 my-10">
      <GroupItems
        v-if="GroupItems.length"
        v-for="item in GroupItems.filter((_, i) => i >= GroupItems.length / 2)"
        :key="item.id"
        :item="item"
      />
      <LoadingGroupItems v-else />
    </div>
    <GroupAbout />
  </TheContainer>
</template>

<script lang="ts">
import SwiperPreview from '@/components/Home/SwiperPreview.vue'
import TheContainer from '@/components/TheContainer.vue'
import GroupItems from '@/components/Home/GroupItems.vue'
import GroupInformation from '@/components/Home/GroupInformation.vue'
import GroupAbout from '@/components/Home/GroupAbout.vue'
import LoadingGroupItems from '@/components/Home/LoadingGroupItems.vue'
import { defineComponent, onMounted, ref } from 'vue'
import { categoryAndProductInterface } from '@/components/Home/dto'
import axios from 'axios'

export default defineComponent({
  name: 'HomeView',
  setup() {
    const GroupItems = ref<categoryAndProductInterface[]>([])

    onMounted(() => {
      const fetchGroupItems = async () => {
        const { data } = await axios.get('https://back.ykatrin.ru/api/getCategoryAndProduct')

        GroupItems.value = data
      }
      fetchGroupItems()
    })

    return {
      GroupItems,
    }
  },
  components: {
    TheContainer,
    GroupItems,
    SwiperPreview,
    GroupInformation,
    GroupAbout,
    LoadingGroupItems,
  },
})
</script>
