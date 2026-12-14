<script setup lang="ts">
const { locale } = useI18n()

useHead(() => ({
  htmlAttrs: {
    lang: locale.value
  }
}))
</script>

<template>
  <UApp>
    <div class="min-h-screen flex flex-col bg-[#0d1117] text-[#e6edf3]">
      <NuxtPage :page-key="route => route.path" />
    </div>
  </UApp>
</template>
