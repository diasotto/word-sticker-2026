import { ref } from 'vue'

const user = ref({
  name: '',
  email: ''
})

export function useAuth() {

  const login = (email: string, password: string) => {

    if (!email || !password) {
      return false
    }

    user.value = {
      name: 'Otto',
      email
    }

    return true
  }

  const register = (
    name: string,
    email: string,
    password: string
  ) => {

    if (!name || !email || !password) {
      return false
    }

    user.value = {
      name,
      email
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
      name: '',
      email: ''
    }
  }

  return {
    user,
    login,
    register,
    resetPassword,
    logout
  }
}