<template>
  <div>
    <h1>Edit {{ id }}</h1>

    <UForm class="space-y-4" @submit="doUpdate">
      <UFormField label="id" name="id">
        <UInput v-model="state.id" readonly />
      </UFormField>

      <UFormField label="title" name="title">
        <UInput v-model="state.title" />
      </UFormField>

      <UFormField label="detail" name="detail">
        <UTextarea v-model="state.detail" />
      </UFormField>

      <UButton type="submit" color="secondary">บันทึก</UButton>
    </UForm>
  </div>
</template>


<script setup>
const id = useRoute().params.id
let url = useRuntimeConfig().public.apiURL
let news = ref(null)
let hasError = ref(false)

let state = reactive({
  id: null,
  title: null,
  detail: null
})

$fetch(`${url}/news/${id}`)
  .then(result => {
    if (result.success) {
      state.id = result.data[0].id
      state.title = result.data[0].title
      state.detail = result.data[0].detail
    }
  })
  .catch(error => {
    console.log(error)
  })

async function doUpdate() {
  await $fetch(`${url}/news/${id}`, {
    method: 'PUT',
    body: state
  })
    .then(result => {
      if (result.success) {
        navigateTo('/news')
      }
    })
    .catch(error => {
      console.log(error)
    })
}
</script>