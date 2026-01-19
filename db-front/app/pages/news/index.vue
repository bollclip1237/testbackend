<template>
  <div>
    <div class="text-end mb-5">
      <UButton color="secondary" to="/news/form">Add New</UButton>
    </div>
    <div class="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4">
      <UPageCard v-for="item in news" icon="i-simple-icons-tailwindcss">
        <template #title>{{ item.title }}</template>
        <template #description>
          <p class="text-xs text-gray-300">{{ item.published_date }}</p>
          <p class="my-4">{{ item.detail }}</p>
          <div class="flex gap-3">
            <UButton :to="`/news/${item.id}`" color="secondary">รายละเอียด</UButton>
            <UButton :to="`/news/form/${item.id}`" color="primary">แก้ไข</UButton>
            <UButton @click="doDelete(`${item.id}`)" color="error" class="cursor-pointer">ลบ</UButton>
          </div>
        </template>
      </UPageCard>
    </div>
  </div>
</template>


<script setup>

let url = useRuntimeConfig().public.apiURL
let news = ref(null)
let hasError = ref(false)


$fetch(`${url}/news`)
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

async function doDelete(id) {
  if (confirm("ต้องการลบข้อมูล")) {
    await $fetch(`${url}/api/news/${id}`, { method: 'DELETE' })
      .then(result => {
        if (result.success) {
          window.location = "/news"
        }
        else {
          console.log('Error')
        }
      })
      .catch(error => {
        console.log(error)
      })
  }
}

</script>