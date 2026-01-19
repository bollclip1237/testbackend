<template>
  <div>
    <div v-if="hasError">
      <p class="text-center text-red-400 mt-10">-- ไม่พบข้อมูลบุคลากร --</p>
      <div class="text-center mt-4">
        <UButton @click="$router.back()" color="gray">กลับ</UButton>
      </div>
    </div>

    <div v-else-if="personals">
      <UPageCard icon="i-heroicons-user" class="w-1/2 mx-auto">
        
        <template #title>
          <span class="text-xl font-bold">{{ personals.personal_id }}</span>
        </template>

        <template #description>
          <div class="mt-2">
            
            <div class="flex items-center gap-2 text-gray-400 mb-2">
              <UIcon name="i-heroicons-envelope" />
              <span>{{ personals.name || '-' }}</span>
            </div>

            <div class="flex items-center gap-2 text-gray-400 mb-2">
              <UIcon name="i-heroicons-envelope" />
              <span>{{ personals.email || '-' }}</span>
            </div>

            <div class="flex items-center gap-2 text-lg text-white mb-6">
              <UIcon name="i-heroicons-phone" />
              <span>{{ personals.phone || '-' }}</span>
            </div>
            
            <hr class="border-gray-700 mb-4">

            <div class="flex justify-between items-center">
              <UButton @click="$router.back()" color="gray" variant="ghost">
                <UIcon name="i-heroicons-arrow-left" /> Back
              </UButton>
              
              <UButton :to="`/personals/form/${personals.personal_id}`" color="primary">
                แก้ไขข้อมูล
              </UButton>
            </div>
          </div>
        </template>
      </UPageCard>
    </div>
  </div>
</template>

<script setup>
const route = useRoute()
const config = useRuntimeConfig()
const url = config.public.apiURL
const id = route.params.id

// เปลี่ยนชื่อตัวแปรให้อ่านง่ายขึ้น (optional) หรือใช้ชื่อเดิมก็ได้
const personals = ref(null)
const hasError = ref(false)

// Fetch ข้อมูลตาม ID
$fetch(`http://localhost:3002/personals/${id}`)
  .then(result => {
    if (result.success) {
      // ถ้า API ส่งกลับมาเป็น Object {} ก้อนเดียว (ปกติของการ get by id)
      // ให้ใส่ค่าลงไปตรงๆ เลย ไม่ต้องวนลูป
      personals.value = result.data
      
      // *กันเหนียว: ถ้า API ของคุณดันส่งมาเป็น Array [ {} ] ให้ใช้บรรทัดล่างนี้แทน
      // if (Array.isArray(result.data)) personals.value = result.data[0]
    }
    else {
      hasError.value = true
    }
  })
  .catch(error => {
    console.error(error)
    hasError.value = true
  })
</script>