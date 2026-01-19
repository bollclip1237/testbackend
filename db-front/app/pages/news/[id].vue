<template>
  <div>
    <div v-if="hasError">
      <p class="text-center">-- ไม่พบข้อมูล --</p>
    </div>
    <div v-else>
      <UPageCard v-for="item in news" icon="i-simple-icons-tailwindcss" class="w-1/2 mx-auto">
        <template #title>{{ item.title }}</template>
        <template #description>
          <p class="text-xs text-gray-300">{{ item.published_date }}</p>
          <p class="my-4">{{ item.detail }}</p>
          <p>
            <UButton @click="$router.back()">Back</UButton>
          </p>
        </template>
      </UPageCard>
    </div>
  </div>
</template>

<script setup>
let url = useRuntimeConfig().public.apiURL
const id = useRoute().params.id
let news = ref(null)
let hasError = ref(false)


$fetch(`${url}/news/${id}`)
  .then(result => {
    if (result.success) {
      news.value = result.data
    }
    else {
      hasError.value = true
    }
  })
  .catch(error => {
    console.log(error)
  })
</script>