<template>
  <IonPage>
    <AppHeader />

    <IonContent class="ion-padding">
      <h2>Conquistas</h2>

      <IonCard v-for="achievement in achievements" :key="achievement.id">
        <IonCardHeader>
          <div class="achievement-title">
            <span class="achievement-icon">{{ achievement.icon }}</span>
            <div>
              <IonCardTitle>{{ achievement.name }}</IonCardTitle>
              <IonCardSubtitle>{{ achievement.description }}</IonCardSubtitle>
            </div>
          </div>
        </IonCardHeader>

        <IonCardContent>
          <div class="achievement-status">
            <IonBadge :color="achievement.unlocked ? 'success' : 'medium'">
              {{ achievement.unlocked ? 'Desbloqueada' : 'Bloqueada' }}
            </IonBadge>
            <span v-if="achievement.unlockedAt">{{ achievement.unlockedAt }}</span>
          </div>
        </IonCardContent>
      </IonCard>
    </IonContent>
  </IonPage>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { IonPage, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonBadge } from '@ionic/vue'
import AppHeader from '@/components/AppHeader.vue'
import { useAuth } from '@/composables/useAuth'
import { getAchievementsForUser } from '@/services/database'

const { user } = useAuth()
const achievements = ref<any[]>([])

onMounted(async () => {
  if (user.value.id) {
    achievements.value = await getAchievementsForUser(user.value.id)
  }
})
</script>

<style scoped>
.achievement-title {
  display: flex;
  align-items: center;
  gap: 12px;
}

.achievement-icon {
  font-size: 24px;
}

.achievement-status {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
