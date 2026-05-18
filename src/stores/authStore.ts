import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { authService } from '../services/authService'
import { jwtDecode } from 'jwt-decode'
import axios from 'axios'

interface DecodedToken {
  sub: string
  exp: number
}
const userRole = ref<'qa' | 'lead' | null>(null)
export const useAuthStore = defineStore('authStoreId', () => {
  const token = ref('')
  const authServiceError = ref('')

  const isLoggedIn = computed(() => !!token.value)

  const getUserId = computed(() => {
    if (!token.value) return ''
    const payload: DecodedToken = jwtDecode(token.value)
    return payload.sub
  })

  async function updatePasswordInStore(newPassword: string) {
    try {
      const userId = getUserId.value

      await axios.patch(
        `http://localhost:3000/users/${userId}`,
        {
          password: newPassword
        },
        {
          headers: {
            Authorization: `Bearer ${token.value}`
          }
        }
      )
    } catch (error: any) {
      throw new Error(error.message || 'Erreur lors du changement de mot de passe.')
    }
  }
  async function updateNameInStore(newName: string) {
    try {
      const userId = getUserId.value
      await axios.patch(
        `http://localhost:3000/users/${userId}`,
        {
          name: newName
        },
        {
          headers: {
            Authorization: `Bearer ${token.value}`
          }
        }
      )
    } catch (error: any) {
      throw new Error(error.message || 'Erreur lors du changement de mot de passe.')
    }
  }

  const isTokenExpired = computed(() => {
    if (!token.value) return true
    const payload: DecodedToken = jwtDecode(token.value)
    const now = new Date().getTime() / 1000
    return payload.exp < now
  })

  function clearError() {
    authServiceError.value = ''
  }

  function logout() {
    token.value = ''
    localStorage.removeItem('token')
  }

  function loadPersistedToken() {
    const storedToken = localStorage.getItem('token')
    if (storedToken) token.value = storedToken
    const storedRole = localStorage.getItem('role')
    if (storedRole) userRole.value = storedRole as 'qa' | 'lead'
  }

  async function login(credential: { email: string; password: string }) {
    try {
      clearError()
      const newToken = await authService.getToken(credential)
      if (newToken) {
        token.value = newToken
        localStorage.setItem('token', token.value)

        userRole.value = credential.email === 'lead@test.com' ? 'lead' : 'qa'
        localStorage.setItem('role', userRole.value)
      }
    } catch (error: any) {
      authServiceError.value = error.message || 'Unknown error'
    }
  }

  function refreshToken() {
    logout() // Simplified action for token refresh: logs out the user
  }

  return {
    token,
    authServiceError,
    isLoggedIn,
    getUserId,
    isTokenExpired,
    clearError,
    userRole,
    logout,
    loadPersistedToken,
    login,
    refreshToken,
    updatePassword: updatePasswordInStore,
    updateName: updateNameInStore
  }
})
