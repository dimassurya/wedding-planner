<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <!-- Clip untuk membuat efek cincin saling bertaut (interlocking) di persilangan atas -->
      <clipPath :id="clipId">
        <rect x="0" y="0" width="64" height="34" />
      </clipPath>
    </defs>

    <!-- Cincin Kiri (Brass Gold) -->
    <g transform="rotate(-35 25.5 32.5)">
      <ellipse cx="25.5" cy="32.5" rx="11.5" ry="19" stroke="#CD9F65" stroke-width="2.8" />
      <ellipse cx="25.5" cy="32.5" rx="8.2" ry="15.7" stroke="#CD9F65" stroke-width="1.4" opacity="0.85" />
    </g>

    <!-- Cincin Kanan (Bordeaux) -->
    <g transform="rotate(35 38.5 32.5)">
      <ellipse cx="38.5" cy="32.5" rx="11.5" ry="19" stroke="#6E151A" stroke-width="2.8" />
      <ellipse cx="38.5" cy="32.5" rx="8.2" ry="15.7" stroke="#6E151A" stroke-width="1.4" opacity="0.9" />
    </g>

    <!-- Overpass Cincin Kiri di persilangan atas agar tampak bertaut -->
    <g :clip-path="`url(#${clipId})`">
      <g transform="rotate(-35 25.5 32.5)">
        <ellipse cx="25.5" cy="32.5" rx="11.5" ry="19" stroke="#CD9F65" stroke-width="2.8" />
        <ellipse cx="25.5" cy="32.5" rx="8.2" ry="15.7" stroke="#CD9F65" stroke-width="1.4" opacity="0.85" />
      </g>
    </g>

    <!-- Aksen Sparkle (kanan atas) -->
    <path
      d="M54 9.5L55.3 13.7L59.5 15L55.3 16.3L54 20.5L52.7 16.3L48.5 15L52.7 13.7Z"
      fill="#CD9F65"
    />

    <!-- Aksen Botanical Leaves (kanan bawah) -->
    <path
      d="M44.5 52.5C47.5 52.5 50.2 50.8 51.5 48.2C48.5 48.2 45.8 49.9 44.5 52.5Z"
      fill="#CD9F65"
    />
    <path
      d="M49.5 54.5C52.5 54.8 55.2 53.5 56.8 51.2C53.8 50.9 51.1 52.2 49.5 54.5Z"
      fill="#CD9F65"
      opacity="0.88"
    />
  </svg>
</template>

<script setup>
import { useId } from 'vue'

defineProps({
  size: {
    type: [Number, String],
    default: 24,
  },
})

const clipId = `sm-interlock-${useId()}`
</script>
