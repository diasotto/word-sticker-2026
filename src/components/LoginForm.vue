<template>
  <div>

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
      @click="emitLogin"
    >
      Entrar
    </IonButton>

  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

import {
  IonItem,
  IonInput,
  IonButton
} from '@ionic/vue'

const emit = defineEmits(['login'])

const email = ref('')
const password = ref('')

function emitLogin() {
  emit('login', {
    email: email.value,
    password: password.value
  })
}
</script>