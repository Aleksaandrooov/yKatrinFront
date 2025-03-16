<template>
  <div class="">
    <FloatLabel variant="on">
      <InputText
        :value="modelValue"
        @input="(e: Event) => $emit('update:modelValue', (e.target as HTMLInputElement)?.value)"
        :id="name"
        :name="name"
        class="w-full !rounded-xl"
      />
      <label :for="name">{{ label }}</label>
    </FloatLabel>
    <Message :v-if="error" severity="error" size="small" variant="simple" class="ml-2">{{
      error
    }}</Message>
  </div>
</template>
<script lang="ts">
import { FloatLabel, InputText, Message } from 'primevue'
import { defineComponent } from 'vue'

export default defineComponent({
  props: ['name', 'modelValue', 'error', 'label'],
  emits: ['update:modelValue'],
  components: {
    InputText,
    FloatLabel,
    Message,
  },
})
</script>
