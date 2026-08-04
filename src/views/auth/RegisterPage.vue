<template>
  <IonPage>
    <IonContent class="ion-padding">

      <div class="container">

        <h1>Cadastro</h1>

        <IonItem>
          <IonInput
            v-model="name"
            label="Nome"
            label-placement="floating"
          />
        </IonItem>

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

        <IonButton
          expand="block"
          @click="handleRegister"
        >
          Cadastrar
        </IonButton>

        <IonButton
          fill="clear"
          expand="block"
          @click="router.push('/login')"
        >
          Voltar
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

const name = ref('')
const email = ref('')
const password = ref('')

const { register } = useAuth()

async function handleRegister() {
  const success = await register(
    name.value,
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