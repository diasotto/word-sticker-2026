<template>
  <div>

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
      @click="emitRegister"
    >
      Cadastrar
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

const emit = defineEmits(['register'])

const name = ref('')
const email = ref('')
const password = ref('')

function emitRegister() {
  emit('register', {
    name: name.value,
    email: email.value,
    password: password.value
  })
}
</script>