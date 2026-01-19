<template>
  <div>
    <div class="text-end mb-5">
      <UButton color="secondary" to="/personals/form">Add New</UButton>
    </div>
    <div class="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4">
      <UPageCard v-for="item in personals" icon="i-heroicons-user">
        <template #title>ID {{ item.personal_id }}</template>
        <template #description>
          <p class="text-xl">Name {{ item.name }}</p>
          <p class="text-xs text-gray-300">Email {{ item.email }}</p>
          <p class="my-4">Tel. {{ item.phone }}</p>
          <div class="flex gap-3">
            <UButton :to="`/personals/${item.personal_id}`" color="secondary">รายละเอียด</UButton>
            <UButton :to="`/personals/form/${item.personal_id}`" color="primary">แก้ไข</UButton>
            <UButton @click="doDelete(`${item.personal_id}`)" color="error" class="cursor-pointer">ลบ</UButton>
          </div>
        </template>
      </UPageCard>
    </div>
  </div>
</template>


<script setup>

let url = useRuntimeConfig().public.apiURL
let personals = ref(null)
let hasError = ref(false)


$fetch(`http://localhost:3002/personals`)
  .then(result => {
    if (result.success) {
      personals.value = result.data
    }
    else {
      hasError.value = true
    }
  })
  .catch(error => {
    console.log(error)
  })

async function doDelete(id) {
  if (confirm("ต้องการลบข้อมูลบุคลากรนี้ใช่หรือไม่?")) {
    await $fetch(`http://localhost:3002/personals/${id}`, { method: 'DELETE' })
      .then(result => {
        if (result.success) {
          window.location = "/personals"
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