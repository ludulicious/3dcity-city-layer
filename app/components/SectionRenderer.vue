<script setup lang="ts">
import type {
  HighlightItem,
  ImpressionItem,
  PageSectionEnvelope,
  SpecialItem
} from '../../shared/types'

defineProps<{
  sections?: PageSectionEnvelope[]
  xmasState?: { stallCount: number; daysLeft: number } | null
}>()

const { data: allSpecials } = await useAsyncData<SpecialItem[]>(
  'city-specials',
  () => (queryCollection as (name: string) => any)('specials').all()
)
const { data: allHighlights } = await useAsyncData<HighlightItem[]>(
  'city-highlights',
  () => (queryCollection as (name: string) => any)('highlights').all()
)
const { data: allImpressions } = await useAsyncData<ImpressionItem[]>(
  'city-impressions',
  () => (queryCollection as (name: string) => any)('impressions').all()
)
</script>

<template>
  <template
    v-for="section in sections || []"
    :key="section.id"
  >
    <BlocksCitySpecialsBlock
      v-if="section.blockId === '@3dcity/specials'"
      :instance-id="section.id"
      :block-id="section.blockId"
      :data="section.data"
      :all-specials="(allSpecials || []) as unknown as SpecialItem[]"
      :xmas-state="xmasState ?? null"
    />
    <BlocksCityHighlightsBlock
      v-else-if="section.blockId === '@3dcity/highlights'"
      :instance-id="section.id"
      :block-id="section.blockId"
      :data="section.data as any"
      :all-highlights="(allHighlights || []) as unknown as HighlightItem[]"
    />
    <BlocksCityImpressionsBlock
      v-else-if="section.blockId === '@3dcity/impressions'"
      :instance-id="section.id"
      :block-id="section.blockId"
      :data="section.data as any"
      :all-impressions="(allImpressions || []) as unknown as ImpressionItem[]"
    />
    <BlocksCityControlsBlock
      v-else-if="section.blockId === '@3dcity/controls'"
      :instance-id="section.id"
      :block-id="section.blockId"
      :data="section.data as any"
    />
    <BlocksCitySourcesBlock
      v-else-if="section.blockId === '@3dcity/sources'"
      :instance-id="section.id"
      :block-id="section.blockId"
      :data="section.data as any"
    />
  </template>
</template>
