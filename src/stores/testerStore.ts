import { defineStore } from 'pinia'
import type { Tester } from '../scripts/types'
import axios from 'axios'
import { ref } from 'vue'

let nextTesterId = 1
  const testers = ref<Tester[]>([])
 
    async function addTester(name: string, email: string, password: string) {
      testers.value.push({ id: nextTesterId++, name, email })
      await axios.post('http://localhost:3000/register', {
        email: email,
        password: password,
        name: name
      })
    }
    
   function removeTester(id: number) {
      testers.value = testers.value.filter((t) => t.id !== id)
    }
  
export const useTesterStore = defineStore('testerStore', () => {
 return {
    testers,
    addTester,
    removeTester
   }
}, {
   persist:true
})
