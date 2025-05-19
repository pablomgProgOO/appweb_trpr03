import { defineStore } from 'pinia'
import type { Bug } from '../scripts/types'
import axios from 'axios'

let bugIdCounter = 0

export const useBugStore = defineStore('bugStore', {
  state: () => ({
    bugs: [] as Bug[],
    isBugCreationBlocked: false,
    criticalAlert: false
  }),
  actions: {
    async addBug(partialBug: Omit<Bug, 'id' | 'createdAt' | 'status'>) {
      if (this.isBugCreationBlocked) {
        throw new Error('La création de bogues est actuellement désactivée.')
      }
      const newBug: Bug = {
        ...partialBug,
        id: Date.now(),
        createdAt: new Date().toISOString(),
        status: 'open'
      }
      this.bugs.push(newBug)
    },
    toggleBugCreationBlock() {
      this.isBugCreationBlocked = !this.isBugCreationBlocked
    },
    getBugById(id: number): Bug | undefined {
      return this.bugs.find((bug) => bug.id === id)
    },
    clearBugs() {
      this.bugs = []
    },
    triggerCriticalAlert() {
      this.criticalAlert = true
    },
    clearCriticalAlert() {
      this.criticalAlert = false
    },
    resolveBug(id: number) {
      const bug = this.bugs.find((b) => b.id === id)
      if (bug) {
        bug.status = 'resolved'
      }
    }
  }
})
