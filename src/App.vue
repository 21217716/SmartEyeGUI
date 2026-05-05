<script setup lang="ts">
import NavBar from './components/layout/NavBar.vue'
import Sidebar from './components/layout/Sidebar.vue'
</script>

<template>
  <div class="flex flex-col h-screen w-screen overflow-hidden bg-bg-base">
    <NavBar />
    <div class="flex flex-1 overflow-hidden">
      <Sidebar />
      <main class="flex-1 overflow-hidden">
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </main>
    </div>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
