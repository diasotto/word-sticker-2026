<template>

  <IonPage>

    <AppHeader />

    <IonContent class="ion-padding">

      <h2>Minha Coleção</h2>

      <StickerList
        :stickers="collectedOnly"
        @toggle="toggleCollected"
      />

    </IonContent>

  </IonPage>

</template>

<script setup lang="ts">

import { computed } from 'vue'

import {
  IonPage,
  IonContent
} from '@ionic/vue'

import AppHeader from '@/components/AppHeader.vue'
import StickerList from '@/components/StickerList.vue'

import { useAlbum } from '@/composables/useAlbum'

const {
  allStickers,
  toggleCollected
} = useAlbum()

const collectedOnly = computed(() =>
  allStickers.value.filter(
    item => item.collected
  )
)

</script>