import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useCategoryStore = defineStore(
  'categoryStore',
  () => {
    const categories = ref<string[]>(['Visuel', 'Gameplay', 'Performance'])

    function addCategory(newCategory: string) {
      const trimmed = newCategory.trim()
      if (trimmed && !categories.value.includes(trimmed)) {
        categories.value.push(trimmed)
      }
    }

    function removeCategory(category: string) {
      categories.value = categories.value.filter((c) => c !== category)
    }

    return {
      categories,
      addCategory,
      removeCategory
    }
  },
  {
    persist: true
  }
)
