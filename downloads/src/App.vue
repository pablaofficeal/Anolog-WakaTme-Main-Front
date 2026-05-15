<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { downloadPagePaths } from './constants/downloadPages'
import DownloadJetBrains from './pages/DownloadJetBrains.vue'
import DownloadPlugMyIDE from './pages/DownloadPlugMyIDE.vue'

const defaultPath = downloadPagePaths.vsCode
const currentPath = ref(window.location.pathname)

const normalizedPath = computed(() => {
  if (currentPath.value === '/') {
    return '/'
  }

  return currentPath.value.endsWith('/')
    ? currentPath.value
    : `${currentPath.value}/`
})

const currentPage = computed(() => {
  if (normalizedPath.value === downloadPagePaths.jetBrains) {
    return downloadPagePaths.jetBrains
  }

  return downloadPagePaths.vsCode
})

const syncPath = (nextPath: string) => {
  if (window.location.pathname !== nextPath) {
    window.history.replaceState({}, '', nextPath)
  }

  currentPath.value = window.location.pathname
}

const handlePopState = () => {
  currentPath.value = window.location.pathname
}

onMounted(() => {
  window.addEventListener('popstate', handlePopState)

  if (window.location.pathname === '/') {
    syncPath(defaultPath)
    return
  }

  if (normalizedPath.value === downloadPagePaths.jetBrains && window.location.pathname !== downloadPagePaths.jetBrains) {
    syncPath(downloadPagePaths.jetBrains)
  } else if (normalizedPath.value !== downloadPagePaths.vsCode || window.location.pathname !== downloadPagePaths.vsCode) {
    syncPath(defaultPath)
  }

})

onBeforeUnmount(() => {
  window.removeEventListener('popstate', handlePopState)
})
</script>

<template>
  <DownloadPlugMyIDE v-if="currentPage === downloadPagePaths.vsCode" />
  <DownloadJetBrains v-else />
</template>
