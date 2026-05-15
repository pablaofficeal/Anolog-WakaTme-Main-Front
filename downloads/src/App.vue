<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import DownloadPlugMyIDE from './pages/DownloadPlugMyIDE.vue'

const targetPath = '/docs/download/plugins/my/ide/'
const currentPath = ref(window.location.pathname)

const normalizedPath = computed(() => {
  if (currentPath.value === '/') {
    return '/'
  }

  return currentPath.value.endsWith('/')
    ? currentPath.value
    : `${currentPath.value}/`
})

const isDownloadPage = computed(() => normalizedPath.value === targetPath)

const syncPath = (nextPath: string) => {
  if (window.location.pathname !== nextPath) {
    window.history.replaceState({}, '', nextPath)
  }

  currentPath.value = window.location.pathname
}

onMounted(() => {
  if (window.location.pathname === '/') {
    syncPath(targetPath)
    return
  }

  if (normalizedPath.value === targetPath && window.location.pathname !== targetPath) {
    syncPath(targetPath)
  }
})
</script>

<template>
  <DownloadPlugMyIDE v-if="isDownloadPage" />
</template>