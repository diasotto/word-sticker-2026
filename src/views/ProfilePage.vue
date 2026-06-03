<template>

  <IonPage>

    <AppHeader />

    <IonContent class="ion-padding">

      <IonCard>

        <IonCardHeader>

          <IonCardTitle>
            {{ user.name || 'Usuário' }}
          </IonCardTitle>

          <IonCardSubtitle>
            {{ user.email }}
          </IonCardSubtitle>

        </IonCardHeader>

      </IonCard>

      <h2>
        Figurinhas coletadas:
        {{ collectedCount }}
      </h2>

      <IonButton
        expand="block"
        color="danger"
        @click="handleLogout"
      >
        Sair
      </IonButton>

    </IonContent>

  </IonPage>

</template>

<script setup lang="ts">

import { useRouter } from 'vue-router'

import {
  IonPage,
  IonContent,
  IonButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle
} from '@ionic/vue'

import AppHeader from '@/components/AppHeader.vue'

import { useAuth } from '@/composables/useAuth'
import { useAlbum } from '@/composables/useAlbum'

const router = useRouter()

const { user, logout } = useAuth()

const {
  collectedCount
} = useAlbum()

function handleLogout() {

  logout()

  router.push('/login')
}

</script>