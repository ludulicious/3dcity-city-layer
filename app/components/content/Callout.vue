<script setup lang="ts">
const props = withDefaults(defineProps<{
  title: string
  tone?: 'info' | 'success' | 'warning'
  compact?: boolean
}>(), {
  tone: 'info',
  compact: false
})

const alertColor = computed(() => {
  if (props.tone === 'success') return 'success'
  if (props.tone === 'warning') return 'warning'
  return 'info'
})
</script>

<template>
  <UAlert
    :title="title"
    :color="alertColor"
    icon="i-lucide-info"
    variant="subtle"
    :class="compact ? 'my-4 py-3' : 'my-6'"
  >
    <template #description>
      <div class="city-prose">
        <slot />
      </div>
    </template>
  </UAlert>
</template>
