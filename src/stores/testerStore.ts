import { defineStore } from 'pinia'
import type { Tester } from '../scripts/types'
import axios from 'axios'

let nextTesterId = 1

export const useTesterStore = defineStore('testerStore', {
  state: () => ({
    testers: [] as Tester[]
  }),
  actions: {
    async addTester(name: string, email: string, password: string) {
      this.testers.push({ id: nextTesterId++, name, email })
      await axios.post('http://localhost:3000/register', {
        email: email,
        password: password,
        name: name
      })
    },
    removeTester(id: number) {
      this.testers = this.testers.filter((t) => t.id !== id)
    }
  }
})
