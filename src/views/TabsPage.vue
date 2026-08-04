<template>
  <IonPage>

    <IonTabs>

      <IonRouterOutlet />

      <IonTabBar slot="bottom">

        <IonTabButton
          tab="album"
          href="/tabs/album"
        >
          <IonIcon :icon="trophyOutline" />
          <IonLabel>Álbum</IonLabel>
        </IonTabButton>

        <IonTabButton
          tab="collection"
          href="/tabs/collection"
        >
          <IonIcon :icon="starOutline" />
          <IonLabel>Coleção</IonLabel>
        </IonTabButton>

        <IonTabButton
          tab="achievements"
          href="/tabs/achievements"
        >
          <IonIcon :icon="medalOutline" />
          <IonLabel>Conquistas</IonLabel>
        </IonTabButton>

        <IonTabButton
          tab="stats"
          href="/tabs/stats"
        >
          <IonIcon :icon="barChartOutline" />
          <IonLabel>Estatísticas</IonLabel>
        </IonTabButton>

        <IonTabButton
          tab="about"
          href="/tabs/about"
        >
          <IonIcon :icon="informationCircleOutline" />
          <IonLabel>Sobre</IonLabel>
        </IonTabButton>

        <IonTabButton
          tab="profile"
          href="/tabs/profile"
        >
          <IonIcon :icon="personOutline" />
          <IonLabel>Perfil</IonLabel>
        </IonTabButton>

      </IonTabBar>

    </IonTabs>

  </IonPage>
</template>

<script setup lang="ts">
import {
  IonPage,
  IonTabs,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonIcon,
  IonLabel
} from '@ionic/vue'

import {
  trophyOutline,
  starOutline,
  medalOutline,
  barChartOutline,
  informationCircleOutline,
  personOutline
} from 'ionicons/icons'
</script>