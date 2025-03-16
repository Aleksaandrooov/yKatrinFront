<template>
  <form @submit.prevent="onSubmit">
    <div class="flex gap-2 items-center">
      <FloatLabel variant="on" class="flex-1">
        <InputText
          @keyup.enter="onSubmit"
          :disabled="isSubmitting"
          id="CategoryInput"
          class="!rounded-xl w-full"
          v-model="nValue"
        />
        <label for="CategoryInput">Название</label>
      </FloatLabel>
      <Button :disabled="isSubmitting" type="submit" class="!p-2 !rounded-xl"><PlusIcon /></Button>
    </div>
    <Message v-if="nError" severity="error" size="small" variant="simple" class="ml-2">
      {{ nError }}
    </Message>
    <Textarea
      :disabled="isSubmitting"
      v-model="dValue"
      class="mt-2 w-full !rounded-xl min-h-[45px]"
      placeholder="Описание"
    />
    <Message v-if="dError" severity="error" size="small" variant="simple" class="ml-2">
      {{ dError }}
    </Message>
  </form>
</template>
<script lang="ts">
import { Button, FloatLabel, InputText, Message, Textarea } from 'primevue'
import { useHookFormCategory } from '@/use/useHookFormCategory'
import { defineComponent } from 'vue'
import { PlusIcon } from 'lucide-vue-next'
import { useForm } from 'vee-validate'
import axios from 'axios'

export default defineComponent({
  emits: ['updateCategory'],
  setup(_, context) {
    const { handleSubmit, isSubmitting, resetForm } = useForm()

    const onSubmit = handleSubmit(async (data) => {
      const activeElement = document.activeElement as HTMLElement
      activeElement.blur()

      await axios
        .post('https://back.ykatrin.ru/api/admin/categoryAdd', {
          name: data.name,
          description: data.description || '',
        })
        .then(() => {
          context.emit('updateCategory')
          resetForm()
        })
    })

    return {
      ...useHookFormCategory(),
      onSubmit,
      isSubmitting,
    }
  },

  components: {
    InputText,
    FloatLabel,
    Textarea,
    Button,
    Message,
    PlusIcon,
  },
})
</script>
<style></style>
