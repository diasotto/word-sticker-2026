<template>
  <IonPage>
    <AppHeader />

    <IonContent class="ion-padding">
      <h2>Estatísticas</h2>

      <IonCard>
        <IonCardHeader>
          <IonCardTitle>Progresso do álbum</IonCardTitle>
        </IonCardHeader>
        <IonCardContent>
          <p>{{ stats.totalCollected }} de {{ stats.totalStickers }} figurinhas</p>
          <IonProgressBar :value="stats.completionPercent / 100" />
          <p>{{ stats.completionPercent }}% concluído</p>
        </IonCardContent>
      </IonCard>

      <IonCard>
        <IonCardHeader>
          <IonCardTitle>Por raridade</IonCardTitle>
        </IonCardHeader>
        <IonCardContent>
          <p>Comuns: {{ stats.commonCollected }}</p>
          <p>Raras: {{ stats.rareCollected }}</p>
          <p>Brilhantes: {{ stats.brilliantCollected }}</p>
        </IonCardContent>
      </IonCard>
    </IonContent>
  </IonPage>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { IonPage, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonProgressBar } from '@ionic/vue'
import AppHeader from '@/components/AppHeader.vue'
import { useAuth } from '@/composables/useAuth'
import { getStatistics } from '@/services/database'

const { user } = useAuth()
const stats = ref({
  totalCollected: 0,
  totalStickers: 0,
  completionPercent: 0,
  commonCollected: 0,
  rareCollected: 0,
  brilliantCollected: 0
})

onMounted(async () => {
  if (user.value.id) {
    stats.value = await getStatistics(user.value.id)
  }
})
</script>
