import { ref } from 'vue'
import { initDatabase, loginUser, registerUser } from '@/services/database'

const user = ref({
  id: null as number | null,
  name: '',
  email: ''
})

export function useAuth() {
  const initialize = async () => {
    await initDatabase()
  }

  const login = async (email: string, password: string) => {
    if (!email || !password) {
      return false
    }

    const record = await loginUser(email, password)

    if (!record) {
      return false
    }

    user.value = {
      id: record.id,
      name: record.name,
      email: record.email
    }

    return true
  }

  const register = async (name: string, email: string, password: string) => {
    if (!name || !email || !password) {
      return false
    }

    const record = await registerUser(name, email, password)

    if (!record) {
      return false
    }

    user.value = {
      id: record.id,
      name: record.name,
      email: record.email
    }

    return true
  }

  const resetPassword = (email: string) => {
    if (!email) {
      return false
    }

    return true
  }

  const logout = () => {
    user.value = {
      id: null,
      name: '',
      email: ''
    }
  }

  return {
    user,
    initialize,
    login,
    register,
    resetPassword,
    logout
  }
}