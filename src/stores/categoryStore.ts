import { defineStore } from 'pinia'

export const useCategoryStore = defineStore('categoryStore', {
  state: () => ({
    categories: ['Visuel', 'Gameplay', 'Performance']
  }),
  actions: {
    addCategory(newCategory: string) {
      if (!this.categories.includes(newCategory)) {
        this.categories.push(newCategory)
      }
    }
  }
})
