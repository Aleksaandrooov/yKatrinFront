<template>
  <TheContainer class="flex items-center justify-center">
    <div class="w-[400px] rounded-2xl p-5">
      <h2 class="text-xl">Авторизация</h2>
      <form @submit="onSubmit" class="flex flex-col gap-3 mt-4">
        <div class="">
          <FloatLabel variant="on">
            <InputText
              v-model="lValue"
              @input="error = null"
              class="w-full !text-sm"
              :invalid="!!error"
              :disabled="isSubmitting"
            />
            <label for="on_label" :class="{ '!text-red-400': error }">Логин</label>
          </FloatLabel>
          <Message v-if="lError" severity="error" size="small" variant="simple">{{
            lError
          }}</Message>
        </div>
        <div class="">
          <FloatLabel variant="on" class="!h-[38px]" :invalid="error">
            <Password
              v-model="pValue"
              @input="error = null"
              inputId="on_label"
              class="!h-[38px] !w-full [&_input]:w-full"
              toggleMask
              :invalid="!!error"
              :feedback="false"
              :disabled="isSubmitting"
            />
            <label for="on_label" :class="{ '!text-red-400': error }">Пароль</label>
          </FloatLabel>
          <Message v-if="pError" severity="error" size="small" variant="simple">{{
            pError
          }}</Message>
        </div>
        <div class="">
          <button :disabled="isSubmitting" class="bg-gray-200/70 py-1 rounded-md !w-full">
            Войти
          </button>
          <Message
            v-if="error"
            severity="error"
            size="small"
            variant="simple"
            class="mt-1 flex justify-center"
            >{{ error }}</Message
          >
        </div>
      </form>
      <Message
        v-if="errorQuntity"
        severity="error"
        size="small"
        variant="simple"
        class="mt-1 flex justify-center"
        >Осталось {{ 3 - errorQuntity }} {{ errorQuntity > 1 ? 'попытка' : 'попытки' }}</Message
      >
    </div>
  </TheContainer>
</template>
<script lang="ts">
import TheContainer from '@/components/TheContainer.vue'
import { defineComponent, ref } from 'vue'
import { FloatLabel, InputText, Password, Message } from 'primevue'
import { useForm } from 'vee-validate'
import { useHookFormAuth } from '@/use/useHookFormAuth'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'
import { AuthSubmit } from '@/use/AuthSubmit'

export default defineComponent({
  name: 'AuthView',
  setup() {
    const { handleSubmit, isSubmitting } = useForm()
    const error = ref<string | null>(null)
    const errorQuntity = ref(0)
    const store = useStore()
    const router = useRouter()

    const onSubmit = handleSubmit(async (value) =>
      AuthSubmit(value, errorQuntity, error, router, store),
    )

    return {
      ...useHookFormAuth(),
      onSubmit,
      errorQuntity,
      error,
      isSubmitting,
    }
  },
  components: {
    TheContainer,
    InputText,
    FloatLabel,
    Password,
    Message,
  },
})
</script>
