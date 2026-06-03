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
  personOutline
} from 'ionicons/icons'
</script>