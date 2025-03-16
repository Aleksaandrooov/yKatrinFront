<template>
  <div class="flex flex-col items-start gap-2">
    <FileUpload
      @select="onFileSelect"
      mode="basic"
      customUpload
      auto
      chooseLabel="Выбрать картинку"
      class="!bg-white !text-purple-600 !rounded-xl"
    />
    <img v-if="image" :src="image.objectURL" class="max-h-[550px] rounded-2xl" />
  </div>
</template>
<script lang="ts">
import { FileUpload, FileUploadSelectEvent } from 'primevue'
import { defineComponent } from 'vue'

export default defineComponent({
  emits: ['upload'],
  props: ['image'],
  setup(_, context) {
    const onFileSelect = (data: FileUploadSelectEvent) => {
      context.emit('upload', data.files[0])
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
