<template>
    <div class="main-container">
        <Menu :active-path="downloadPagePaths.jetBrains" />

        <h1 class="titless">Download Plug My IDE</h1>
        <span class="download-text">Go to JetBrains Marketplace and download</span>

        <a href="https://plugins.jetbrains.com/" target="_blank" rel="noopener noreferrer">
            Download on JetBrains Marketplace
        </a>
        <br />

        <div class="instructions-with-pictures">
            <img :src="photo2" alt="screenshot" class="all-screenshots" loading="lazy" />
        </div>
    </div>
</template>

<script setup lang="ts">
    import Menu from '../components/menu/menu.vue'
    import { downloadPagePaths } from '../constants/downloadPages'
</script>
