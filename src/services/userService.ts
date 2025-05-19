import { parseAxiosError } from '../shared/parseAxiosError'
import axiosAuth from '../shared/axiosAuth'
import axios from 'axios'
import { useAuthStore } from '../stores/authStore'

export const userService = {
  async getUserById(id: string, token: string) {
    const response = await axios.get(`http://localhost:3000/users/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })

    return response.data
  }
}
