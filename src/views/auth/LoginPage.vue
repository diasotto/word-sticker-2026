<template>
  <IonPage>
    <IonContent class="ion-padding">

      <div class="container">

        <h1>⚽ World Sticker 2026</h1>
        <p>Colecione os craques da Copa!</p>

        <IonItem>
          <IonInput
            v-model="email"
            label="Email"
            label-placement="floating"
          />
        </IonItem>

        <IonItem>
          <IonInput
            v-model="password"
            type="password"
            label="Senha"
            label-placement="floating"
          />
        </IonItem>

        <IonButton expand="block" @click="handleLogin">
          Entrar
        </IonButton>

        <IonButton
          fill="clear"
          expand="block"
          @click="router.push('/register')"
        >
          Criar Conta
        </IonButton>

        <IonButton
          fill="clear"
          expand="block"
          @click="router.push('/reset-password')"
        >
          Esqueci minha senha
        </IonButton>

      </div>

    </IonContent>
  </IonPage>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'

import {
  IonPage,
  IonContent,
  IonItem,
  IonInput,
  IonButton
} from '@ionic/vue'

const router = useRouter()

const email = ref('')
const password = ref('')

const { login } = useAuth()

async function handleLogin() {
  const success = await login(
    email.value,
    password.value
  )

  if (success) {
    router.push('/tabs/album')
  }
}
</script>

<style scoped>
.container{
  max-width:400px;
  margin:auto;
  padding-top:80px;
}
</style>