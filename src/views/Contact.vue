<template>
  <section
    class="py-20 bg-gradient-to-b from-pink-50 via-white to-pink-100 min-h-screen flex flex-col"
  >
    <!-- Judul -->
    <h2
      class="text-3xl md:text-4xl font-extrabold text-center text-pink-600 mb-12"
      data-aos="fade-down"
    >
      Hubungi Saya
    </h2>

    <!-- Form -->
    <div class="max-w-3xl mx-auto w-full">
      <form
        @submit.prevent
        class="bg-white p-8 rounded-2xl shadow-md space-y-5"
        data-aos="fade-up"
        data-aos-delay="200"
      >
        <!-- Nama -->
        <div class="text-left">
          <label class="block text-sm font-medium text-gray-700 mb-1">Nama</label>
          <input
            v-model="form.nama"
            type="text"
            placeholder="Tulis nama kamu"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-400 focus:outline-none"
          />
        </div>

        <!-- Email -->
        <div class="text-left">
          <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input
            v-model="form.email"
            type="email"
            placeholder="contoh@email.com"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-400 focus:outline-none"
          />
        </div>

        <!-- No Telepon (Opsional) -->
        <div class="text-left">
          <label class="block text-sm font-medium text-gray-700 mb-1">No Telepon (Opsional)</label>
          <input
            v-model="form.telepon"
            type="text"
            placeholder="08xxxxxxxxxx"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-400 focus:outline-none"
          />
        </div>

        <!-- Pesan -->
        <div class="text-left">
          <label class="block text-sm font-medium text-gray-700 mb-1">Pesan</label>
          <textarea
            v-model="form.pesan"
            rows="4"
            placeholder="Tulis pesan kamu di sini..."
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-400 focus:outline-none"
          ></textarea>
        </div>

        <!-- Tombol Kirim -->
        <div class="flex flex-col md:flex-row gap-4">
          <!-- WhatsApp -->
          <button
            type="button"
            @click="sendWhatsApp"
            class="flex-1 bg-green-600 text-white py-3 rounded-lg font-medium shadow hover:bg-green-700 transition"
          >
            Kirim via WhatsApp
          </button>

          <!-- Email -->
          <button
            type="button"
            @click="sendEmail"
            class="flex-1 bg-pink-600 text-white py-3 rounded-lg font-medium shadow hover:bg-pink-700 transition"
          >
            Kirim via Email
          </button>
        </div>
      </form>
    </div>

    <!-- Info Kontak -->
    <div class="mt-12 space-y-6 max-w-3xl mx-auto w-full">
      <!-- Kontak -->
      <div
        class="bg-white p-8 rounded-3xl shadow-2xl flex flex-col items-center gap-6"
        data-aos="fade-left"
      >
        <h3 class="text-xl font-semibold text-gray-800">Informasi Kontak</h3>
        <div class="flex items-center gap-6 text-3xl">
          <a
            href="mailto:intanrm08@gmail.com"
            class="text-pink-600 hover:text-pink-700 transition"
            target="_blank"
          >
            <i class="fas fa-envelope"></i>
          </a>
          <a
            href="https://wa.me/62882000076168"
            class="text-green-500 hover:text-green-600 transition"
            target="_blank"
          >
            <i class="fab fa-whatsapp"></i>
          </a>
          <a
            href="https://instagram.com/intnrafidaa_"
            class="text-pink-500 hover:text-pink-600 transition"
            target="_blank"
          >
            <i class="fab fa-instagram"></i>
          </a>
        </div>
      </div>

      <!-- Alamat -->
      <div
        class="bg-white p-8 rounded-3xl shadow-2xl"
        data-aos="fade-left"
        data-aos-delay="100"
      >
        <h3 class="text-xl font-semibold mb-4 text-gray-800">Alamat</h3>
        <p class="mb-4">RT.04, RW.02, Sukatali, Situaraja, Sumedang</p>
        <div class="rounded-xl overflow-hidden shadow">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.44756617252!2d107.99568027403431!3d-6.8368207668774605!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68d3822fc0ad2f%3A0x723b70cfc3a51999!2sMasjid%20Jami%20Nurul%20Anwar%20Sukatali!5e0!3m2!1sid!2sid!4v1758270775621!5m2!1sid!2sid"
            width="100%"
            height="200"
            style="border:0;"
            allowfullscreen=""
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>

    <!-- Footer -->
    <Footer class="mt-16" />
  </section>
</template>

<script setup>
import Footer from "@/components/Footer.vue"
import AOS from "aos"
import "aos/dist/aos.css"
import { ref, onMounted } from "vue"

const form = ref({
  nama: "",
  email: "",
  telepon: "",
  pesan: "",
})

// Kirim via WhatsApp
const sendWhatsApp = () => {
  if (!form.value.nama || !form.value.email || !form.value.pesan) {
    alert("Mohon isi nama, email, dan pesan!")
    return
  }
  let text = `Halo, nama saya ${form.value.nama}. `
  if (form.value.telepon) text += `No. Telp: ${form.value.telepon}. `
  text += `${form.value.pesan} (Email: ${form.value.email})`

  const url = `https://wa.me/62882000076168?text=${encodeURIComponent(text)}`
  window.open(url, "_blank")
}

// Kirim via Email
const sendEmail = () => {
  if (!form.value.nama || !form.value.email || !form.value.pesan) {
    alert("Mohon isi nama, email, dan pesan!")
    return
  }
  let body = `Halo, nama saya ${form.value.nama}.\n`
  if (form.value.telepon) body += `No. Telp: ${form.value.telepon}\n`
  body += `${form.value.pesan}\nEmail: ${form.value.email}`

  const mailto = `mailto:intanrm08@gmail.com?subject=Pesan dari ${form.value.nama}&body=${encodeURIComponent(body)}`
  window.location.href = mailto
}

onMounted(() => {
  AOS.init({ duration: 1000, once: true })
})
</script>
