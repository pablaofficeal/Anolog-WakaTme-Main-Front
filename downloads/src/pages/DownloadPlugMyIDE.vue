<template>
    <div class="main-container">
        <Menu />

        <h1 class="titless">Download Plug My IDE</h1>
        <span class="download-text">Go to Vs Code Marketplace and download</span>
        
        <a href="https://marketplace.visualstudio.com/items?itemName=pablaofficeals.analog-wakatime" target="_blank" rel="noopener noreferrer">
            Download on VS Code Marketplace
        </a>
        <br />

        
        <div class="instructions-with-pictures">
            <img :src="photo1" alt="screenshot2" class="all-screenshots" loading="lazy" />
        </div>
    </div>
</template>

<script setup lang="ts">
    import Menu from '../components/menu/menu.vue'
    import photo1 from '../assets/images/download/Screenshot-From-2026-05-15-16-56-53.webp'
    import photo2 from '../assets/images/download/photo_2026-05-15_14-32-25.webp'
</script>