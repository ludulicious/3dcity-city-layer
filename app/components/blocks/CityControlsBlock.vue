<script setup lang="ts">
defineProps<{
  instanceId: string
  blockId: string
  data: {
    title: string
    subtitle?: string
    items: Array<{ keys: string; description: string }>
  }
}>()
</script>

<template>
  <section
    :data-marpos-instance="instanceId"
    :data-marpos-block-id="blockId"
    data-marpos-placement="section"
    class="mt-14"
  >
    <h2 class="m-0 mb-2 text-[clamp(24px,4vw,34px)] font-bold tracking-[-0.02em]">
      {{ data.title }}
    </h2>
    <p
      v-if="data.subtitle"
      class="m-0 mb-5 max-w-[700px] text-[#9aa7b4]"
    >
      {{ data.subtitle }}
    </p>

    <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
      <div
        v-for="(ctrl, idx) in data.items"
        :key="idx"
        class="flex items-center gap-2.5 rounded-xl border border-[#30363d] bg-[#161b22] px-3.5 py-3 text-sm text-[#9aa7b4]"
      >
        <UKbd
          size="md"
          class="border-[#30363d] bg-[#21262d] font-semibold text-[#e6edf3]"
        >
          {{ ctrl.keys }}
        </UKbd>
        <span>{{ ctrl.description }}</span>
      </div>
    </div>
  </section>
</template>
