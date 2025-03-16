<template>
  <div class="flex flex-col items-start">
    <FileUpload
      @select="onFileSelect"
      mode="basic"
      customUpload
      auto
      chooseLabel="Выбрать картинку"
      :class="[
        '!bg-white !text-purple-600 !rounded-xl',
        {
          '!text-red-500 !border-red-500': error && !image,
        },
      ]"
    />
  </div>
  <div v-if="image">
    <img :src="image.objectURL" class="h-[150px] rounded-xl" />
  </div>
</template>
<script lang="ts">
import { FileUpload, FileUploadSelectEvent } from 'primevue'
import { defineComponent } from 'vue'

export default defineComponent({
  emits: ['setImage'],
  props: ['image', 'error'],
  setup(_, context) {
    const onFileSelect = (data: FileUploadSelectEvent) => {
      context.emit('setImage', data.files[0])
    }

    return {
      onFileSelect,
    }
  },

  components: {
    FileUpload,
  },
})
</script>
