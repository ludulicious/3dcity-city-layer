<script setup lang="ts">
import type { CityHomeDoc } from '../../shared/types'

const route = useRoute()
const { locale } = useI18n()
const localePath = useLocalePath()
const config = useRuntimeConfig()

const { data: home } = await useAsyncData<CityHomeDoc | null>(
  () => `city-world-chrome-${locale.value}`,
  () => (queryCollection as (name: string) => any)(`home_${locale.value}`).first(),
  { watch: [locale] }
)

const engineSrc = computed(() => {
  const base = (config.public.engineUrl || 'http://localhost:5173').replace(/\/$/, '')
  const params = new URLSearchParams()
  params.set('lang', locale.value)
  for (const [key, value] of Object.entries(route.query)) {
    if (key === 'lang' || value == null) continue
    if (Array.isArray(value)) {
      for (const item of value) {
        if (item != null) params.append(key, String(item))
      }
    } else {
      params.set(key, String(value))
    }
  }
  return `${base}/?${params.toString()}`
})

useSeoMeta({
  title: () => home.value ? `${home.value.hero.heading} — 3D World` : '3DCITY.LIVE',
  description: () => home.value?.description || ''
})
</script>

<template>
  <div class="relative h-[100dvh] w-screen overflow-hidden bg-[#0d1117]">
    <div class="fixed top-3 left-3 z-20 flex items-center gap-2 rounded-full border border-[#30363d] bg-[#0d1117]/85 p-1.5 backdrop-blur-md">
      <UButton
        :to="localePath('/')"
        size="xs"
        variant="ghost"
        color="neutral"
        icon="i-lucide-arrow-left"
        class="rounded-full text-[#e6edf3] hover:text-[#ffb454]"
      >
        {{ home?.footer.backToSiteLabel || '3DCITY.LIVE' }}
      </UButton>
      <UButton
        :to="engineSrc"
        external
        target="_blank"
        size="xs"
        variant="soft"
        color="primary"
        trailing-icon="i-lucide-external-link"
        class="rounded-full bg-[#ffb454]/15 text-[#ffb454] hover:bg-[#ffb454]/25"
      >
        {{ home?.footer.openDirectLabel || 'Fullscreen' }}
      </UButton>
    </div>

    <iframe
      :src="engineSrc"
      :title="home?.hero.heading || '3DCITY.LIVE'"
      allow="fullscreen; geolocation; autoplay; gamepad"
      allowfullscreen
      class="block h-full w-full border-0 bg-[#0d1117]"
    />
  </div>
</template>
