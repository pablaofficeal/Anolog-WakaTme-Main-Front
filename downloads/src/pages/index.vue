<script setup lang="ts">
import { onMounted } from 'vue'

const targetPath = '/docs/download/plugins/my/ide/'

onMounted(() => {
  if (window.location.pathname !== targetPath) {
    window.history.replaceState({}, '', targetPath)
  }
})
</script>