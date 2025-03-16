<template>
  <Button @click="open = !open" class="flex-1" severity="danger">Удалить</Button>
  <Dialog
    class="!w-[460px] !rounded-2xl !border-none"
    v-model:visible="open"
    dismissableMask
    :draggable="false"
    modal
    header="Удаление поста"
  >
    <Select
      v-model="selectPost"
      :options="posts"
      optionLabel="title"
      optionValue="id"
      placeholder="Выбрать пост"
      class="w-full"
    />
    <Button
      @click="onSubmit"
      class="mt-2 w-full"
      :disabled="!selectPost"
      severity="danger"
      size="small"
      >Удалить</Button
    >
  </Dialog>
</template>
<script lang="ts">
import axios from 'axios'
import { Button, Dialog, Select } from 'primevue'
import { defineComponent, ref } from 'vue'

export default defineComponent({
  props: ['posts'],
  emits: ['fetch'],
  setup(_, context) {
    const open = ref(false)
    const selectPost = ref(null)

    const onSubmit = async () => {
      await axios.delete('https://back.ykatrin.ru/api/admin/postDelete/' + selectPost.value)

      open.value = false
      selectPost.value = null
      await context.emit('fetch')
    }

    return {
      open,
      selectPost,
      onSubmit,
    }
  },
  components: {
    Dialog,
    Button,
    Select,
  },
})
</script>
