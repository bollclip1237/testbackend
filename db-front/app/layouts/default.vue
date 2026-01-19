<template>
  <div>
    <UHeader title="@รัชพล">
      <UNavigationMenu :items="items" class="px-20" />

      <template #body>
        <UNavigationMenu :items="items" orientation="vertical" />
      </template>
    </UHeader>

    <UContainer class="mt-5">
      <slot />
    </UContainer>
  </div>
</template>

<script setup>
const items = ref([
  {
    label: 'ตัวอย่าง',
    icon: 'i-lucide-book-open',
    children: [
      {
        label: 'ข่าวสาร',
        icon: 'i-lucide-house',
        to: '/news/'
      }
    ]
  },
  {
    label: 'สอบ',
    icon: 'solar:accessibility-outline',
    children: [
      {
        label: 'บุคลากร',
        icon: 'solar:accessibility-outline',
        to: '/personals/'
      }
    ]
  },
])
</script>