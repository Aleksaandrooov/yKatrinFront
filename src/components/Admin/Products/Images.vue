<template>
  <div class="flex flex-col">
    <div class="flex justify-between">
      <FileUpload
        @select="onFileSelect"
        mode="basic"
        customUpload
        auto
        chooseLabel="Добавить картинку"
        :class="[
          '!bg-white !text-purple-600 !rounded-xl',
          {
            '!text-red-500 !border-red-500': error && !image.length,
          },
        ]"
      />
      <Button class="!rounded-xl" severity="secondary" @click="$emit('clearImage')"
        >Очистить</Button
      >
    </div>
  </div>
  <ul v-if="image.length > 0" class="flex flex-col gap-5">
    <li v-for="img in image" class="flex gap-3 items-center">
      <div class="w-[220px]">
        <img :src="img.objectURL" class="h-[150px] mx-auto" />
      </div>
      <div class="">
        <h2>{{ img.name }}</h2>
        <span class="text-accent text-sm">{{ (img.size / 1024 / 1024).toFixed(5) }} мбайт</span>
      </div>
    </li>
  </ul>
</template>
<script lang="ts">
import { Button, FileUpload, FileUploadSelectEvent } from 'primevue'
import { defineComponent } from 'vue'

export default defineComponent({
  emits: ['setImage', 'clearImage'],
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
    Button,
  },
})
</script>
