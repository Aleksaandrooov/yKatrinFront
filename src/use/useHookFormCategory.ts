import { useField } from 'vee-validate'
import { Ref } from 'vue'
import * as yup from 'yup'

export const useHookFormCategory = () => {
  const { value: nValue, errorMessage: nError } = useField(
    'name',
    yup
      .string()
      .trim()
      .required('Заполните поле')
      .min(2, 'Название должно содержать не менее 2 символов')
      .max(10, 'Название должно содержать не более 10 символов'),
  ) as { value: Ref<string>; errorMessage: Ref<string | null> }
  const { value: dValue, errorMessage: dError } = useField(
    'description',
    yup.string().trim().optional(),
  ) as { value: Ref<string>; errorMessage: Ref<string | null> }
  return {
    dValue,
    nValue,
    dError,
    nError,
  }
}
