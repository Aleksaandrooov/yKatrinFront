<template>
  <Button @click="open = !open" class="flex-1" severity="danger">Удалить</Button>
  <Dialog
    class="!w-[460px] !rounded-2xl !border-none"
    v-model:visible="open"
    dismissableMask
    :draggable="false"
    modal
    header="Удаление продукта"
  >
    <Select
      v-model="selectProduct"
      :options="products"
      optionLabel="title"
      optionValue="id"
      placeholder="Выбрать продукт"
      class="w-full"
    />
    <Button
      @click="onSubmit"
      class="mt-2 w-full"
      :disabled="!selectProduct"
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
  props: ['products'],
  emits: ['fetch'],
  setup(_, context) {
    const open = ref(false)
    const selectProduct = ref(null)

    const onSubmit = async () => {
      await axios.delete('https://back.ykatrin.ru/api/admin/deleteProducts/' + selectProduct.value)

      open.value = false
      selectProduct.value = null
      await context.emit('fetch')
    }

    return {
      open,
      selectProduct,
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
