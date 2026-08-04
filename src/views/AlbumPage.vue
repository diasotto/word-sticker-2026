<template>

  <IonPage>

    <AppHeader />

    <IonContent class="ion-padding">

      <IonSearchbar
        v-model="search"
        placeholder="Pesquisar jogador ou país"
      />

      <IonSegment v-model="filter">

        <IonSegmentButton value="all">
          <IonLabel>Todas</IonLabel>
        </IonSegmentButton>

        <IonSegmentButton value="collected">
          <IonLabel>Coletadas</IonLabel>
        </IonSegmentButton>

        <IonSegmentButton value="pending">
          <IonLabel>Pendentes</IonLabel>
        </IonSegmentButton>

      </IonSegment>

      <h2>
        Coletadas: {{ collectedCount }}
      </h2>

      <StickerList
        :stickers="filteredStickers"
        @toggle="toggleCollected"
      />

    </IonContent>

  </IonPage>

</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import {
  IonPage,
  IonContent,
  IonSearchbar,
  IonSegment,
  IonSegmentButton,
  IonLabel
} from '@ionic/vue'

import AppHeader from '@/components/AppHeader.vue'
import StickerList from '@/components/StickerList.vue'

import { useAlbum } from '@/composables/useAlbum'
import { useAuth } from '@/composables/useAuth'

const { initialize } = useAuth()
const {
  search,
  filter,
  filteredStickers,
  collectedCount,
  toggleCollected,
  loadStickers
} = useAlbum()

onMounted(async () => {
  await initialize()
  await loadStickers()
})
</script>