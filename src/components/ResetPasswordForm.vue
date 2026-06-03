<template>
  <div>

    <IonItem>
      <IonInput
        v-model="email"
        label="Email"
        label-placement="floating"
      />
    </IonItem>

    <IonButton
      expand="block"
      @click="emitReset"
    >
      Enviar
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

const emit = defineEmits(['reset'])

const email = ref('')

function emitReset() {
  emit('reset', email.value)
}
</script>