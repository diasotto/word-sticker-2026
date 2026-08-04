<template>
  <IonPage>
    <AppHeader />

    <IonContent class="ion-padding">
      <IonCard>
        <IonCardHeader>
          <IonCardTitle>Sobre o app</IonCardTitle>
        </IonCardHeader>
        <IonCardContent>
          <p><strong>Versão:</strong> 1.0.0</p>
          <p>
            <a href="https://example.com/terms" target="_blank" rel="noopener noreferrer">Termos de Uso</a>
          </p>
          <p>
            <a href="https://example.com/privacy" target="_blank" rel="noopener noreferrer">Política de Privacidade</a>
          </p>
        </IonCardContent>
      </IonCard>
    </IonContent>
  </IonPage>
</template>

<script setup lang="ts">
import { IonPage, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardContent } from '@ionic/vue'
import AppHeader from '@/components/AppHeader.vue'
</script>
