<template>
  <IonPage>
    <IonContent class="ion-padding">

      <div class="container">

        <h1>Recuperar Senha</h1>

        <IonItem>
          <IonInput
            v-model="email"
            label="Email"
            label-placement="floating"
          />
        </IonItem>

        <IonButton
          expand="block"
          @click="handleReset"
        >
          Enviar
        </IonButton>

        <IonButton
          fill="clear"
          expand="block"
          @click="router.push('/login')"
        >
          Voltar
        </IonButton>

        <p v-if="success">
          ✅ Email enviado com sucesso!
        </p>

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
const success = ref(false)

const { resetPassword } = useAuth()

function handleReset() {

  success.value = resetPassword(
    email.value
  )
}
</script>

<style scoped>
.container{
  max-width:400px;
  margin:auto;
  padding-top:80px;
}
</style>