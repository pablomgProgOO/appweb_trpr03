import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Bug } from '../scripts/types'
import axios from 'axios'

export const useBugStore = defineStore(
  'bugStore',
  () => {
    const bugs = ref<Bug[]>([])
    const isBugCreationBlocked = ref(false)
    const criticalAlert = ref(false)

    async function addBug(
      partialBug: Omit<Bug, 'id' | 'createdAt' | 'status'>,
      token: string
    ) {
      if (isBugCreationBlocked.value) {
        throw new Error('La création de bogues est actuellement désactivée.')
      }
      const newBug: Bug = {
        ...partialBug,
        id: Date.now(),
        createdAt: new Date().toISOString(),
        status: 'open'
      }

     
      try {
        await axios.post(
          'http://localhost:3000/comments',
          {
            userId: newBug.user_id,
            comment: newBug.description,
            id: newBug.id
          },
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )
      } catch (error: any) {
        console.warn(
          'Impossible de synchroniser le commentaire avec le backend:',
          error?.message
        )
      }

      bugs.value.push(newBug)
    }

    function toggleBugCreationBlock() {
      isBugCreationBlocked.value = !isBugCreationBlocked.value
    }

    function getBugById(id: number): Bug | undefined {
      return bugs.value.find((bug) => bug.id === id)
    }

    function clearBugs() {
      bugs.value = []
    }

    function triggerCriticalAlert() {
      criticalAlert.value = true
    }

    function clearCriticalAlert() {
      criticalAlert.value = false
    }

    function resolveBug(id: number) {
      const bug = bugs.value.find((b) => b.id === id)
      if (bug) {
        bug.status = 'resolved'
      }
    }

    function updateBugPriority(id: number, priority: Bug['priority']) {
      const bug = bugs.value.find((b) => b.id === id)
      if (bug) {
        bug.priority = priority
      }
    }

    function closeBug(id: number) {
      const bug = bugs.value.find((b) => b.id === id)
      if (bug && bug.status !== 'closed') {
        bug.status = 'closed'
      }
    }

    return {
      bugs,
      isBugCreationBlocked,
      criticalAlert,
      addBug,
      toggleBugCreationBlock,
      getBugById,
      clearBugs,
      triggerCriticalAlert,
      clearCriticalAlert,
      resolveBug,
      updateBugPriority,
      closeBug
    }
  },
  {
    persist: true
  }
)
