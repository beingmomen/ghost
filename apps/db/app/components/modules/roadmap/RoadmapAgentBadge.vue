<script setup>
defineProps({
  busy: { type: Boolean, default: false }
});

defineEmits(['clear']);
</script>

<template>
  <span class="inline-flex shrink-0 items-center gap-0.5">
    <UBadge color="warning" variant="subtle" size="sm">agent</UBadge>
    <UButton
      type="button"
      icon="i-lucide-x"
      color="neutral"
      variant="ghost"
      size="xs"
      aria-label="إزالة علامة agent"
      :loading="busy"
      @click="$emit('clear')"
    />
  </span>
</template>
