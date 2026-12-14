<template>
  <div class="space-y-8">
    <div class="city-prose">
      <slot />
    </div>
    <section
      v-if="$slots.details"
      class="rounded-2xl border border-[#30363d] bg-[#161b22] p-6"
    >
      <div class="city-prose">
        <slot name="details" />
      </div>
    </section>
  </div>
</template>
