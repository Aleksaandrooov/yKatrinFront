import { useField } from 'vee-validate'
import { Ref } from 'vue'
import * as yup from 'yup'

export const useHookFormPosts = () => {
  const { value: nValue, errorMessage: nError } = useField(
    'name',
    yup
      .string()
      .trim()
      .required('Заполните поле')
      .min(2, 'Название должно содержать не менее 2 символов')
      .max(20, 'Название должно содержать не более 20 символов'),
  ) as { value: Ref<string>; errorMessage: Ref<string | null> }

  const { value: dValue, errorMessage: dError } = useField(
    'description',
    yup.string().trim().optional(),
  ) as { value: Ref<string>; errorMessage: Ref<string | null> }

  const { value: tValue, errorMessage: tError } = useField('tags', yup.string().optional()) as {
    value: Ref<string>
    errorMessage: Ref<string | null>
  }
  return {
    dValue,
    nValue,
    dError,
    nError,
    tValue,
    tError,
  }
}
