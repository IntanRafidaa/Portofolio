<template>
  <main class="relative bg-gradient-to-b from-mint-100 to-white overflow-hidden">
    <!-- Hero Section -->
    <section class="min-h-screen flex flex-col items-center justify-center text-center px-6 relative">
      <!-- Dekorasi Bubble -->
      <div class="absolute top-10 left-10 w-32 h-32 bg-pink-200/40 rounded-full blur-3xl animate-pulse"></div>
      <div class="absolute bottom-20 right-20 w-40 h-40 bg-teal-200/40 rounded-full blur-3xl animate-bounce"></div>
      <div class="absolute top-1/2 left-5 w-16 h-16 bg-yellow-200/40 rounded-full blur-xl animate-ping"></div>

      <!-- Foto + Glow -->
      <div class="relative mb-6" data-aos="zoom-in" data-aos-delay="100">
        <div class="absolute inset-0 rounded-full bg-pink-400 blur-2xl opacity-40 animate-ping"></div>
        <img 
          :src="heroImage"
          alt="Foto Intan Rafida Mulyani"
          class="relative w-36 h-36 md:w-40 md:h-40 rounded-full shadow-xl border-4 border-pink-200 object-cover transition-transform duration-500 hover:scale-105"
        />
      </div>

      <!-- Nama -->
      <h1 
        class="text-3xl md:text-4xl font-bold text-gray-900 mb-2"
        data-aos="fade-up"
        data-aos-delay="200"
      >
        Hai, Saya <span class="text-pink-600">Intan Rafida Mulyani</span>
      </h1>
      <p 
        class="text-base text-gray-600"
        data-aos="fade-up"
        data-aos-delay="300"
      >
        Pelajar SMK Negeri Situraja | Seni & Kreativitas
      </p>

      <!-- Motto dengan typing effect -->
      <p 
        ref="typingText" 
        class="mt-4 text-sm md:text-base text-pink-500 font-medium italic h-6"
        data-aos="fade-in"
        data-aos-delay="400"
      ></p>

      <!-- Highlight / Teaser -->
      <div 
        class="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto"
      >
        <div 
          class="p-6 bg-white/90 backdrop-blur-md rounded-2xl shadow hover:shadow-xl transition"
          data-aos="flip-left" 
          data-aos-delay="100"
        >
          <span class="text-pink-500 text-2xl">🎨</span>
          <p class="mt-2 text-sm font-medium text-gray-700">Kreativitas</p>
        </div>
        <div 
          class="p-6 bg-white/90 backdrop-blur-md rounded-2xl shadow hover:shadow-xl transition"
          data-aos="flip-left" 
          data-aos-delay="200"
        >
          <span class="text-pink-500 text-2xl">🌸</span>
          <p class="mt-2 text-sm font-medium text-gray-700">Organisasi</p>
        </div>
        <div 
          class="p-6 bg-white/90 backdrop-blur-md rounded-2xl shadow hover:shadow-xl transition"
          data-aos="flip-left" 
          data-aos-delay="300"
        >
          <span class="text-pink-500 text-2xl">⭐</span>
          <p class="mt-2 text-sm font-medium text-gray-700">Prestasi</p>
        </div>
      </div>

      <!-- Scroll indicator -->
      <a href="#portfolio" class="absolute bottom-10 text-pink-500 animate-bounce text-2xl">
        ↓
      </a>
    </section>

    <!-- Portfolio Section -->
<section id="portfolio" class="py-20 bg-gray-50 text-center px-6">
  <h2 
    class="text-2xl font-semibold text-gray-800 mb-10"
    data-aos="fade-up"
  >
    Portofolio
  </h2>

  <!-- Grid Portofolio -->
  <div class="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
    <div
      v-for="(item, index) in portfolio"
      :key="item.id"
      @click="openModal(item)"
      class="p-6 bg-white rounded-xl shadow hover:shadow-lg transition cursor-pointer"
      data-aos="zoom-in"
      :data-aos-delay="100 * (index + 1)"
    >
      <img :src="item.image" :alt="item.title" class="w-full h-40 object-cover rounded-lg mb-3" />
      <h3 class="text-lg font-medium text-pink-600 mb-2">{{ item.title }}</h3>
      <p class="text-sm text-gray-600">{{ item.short }}</p>
    </div>
  </div>

  <!-- Tombol "Lihat Lainnya" -->
  <div class="mt-10">
    <a 
      href="portfolio" 
      class="inline-block px-6 py-3 bg-pink-600 text-white text-sm md:text-base font-medium rounded-full shadow hover:bg-pink-700 transition"
    >
      Lihat Lainnya →
    </a>
  </div>
</section>


    <!-- Modal Detail -->
    <div
      v-if="selected"
      class="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4"
      @click.self="closeModal"
    >
      <div class="bg-white rounded-2xl shadow-xl max-w-3xl w-full p-6 relative animate-fadeIn">
        <!-- Tombol Close -->
        <button
          @click="closeModal"
          class="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-xl"
        >
          ✕
        </button>
        <!-- Gambar Besar -->
        <img 
          :src="selected.image" 
          :alt="selected.title" 
          class="w-full max-h-[70vh] object-contain rounded-lg mb-4" 
        />
        <!-- Judul -->
        <h3 class="text-xl font-bold text-pink-600 mb-2">{{ selected.title }}</h3>
        <!-- Deskripsi lengkap -->
        <p class="text-gray-700 text-sm leading-relaxed">{{ selected.full }}</p>
      </div>
    </div>
    <!-- Contact Section -->
<section id="contact" class="py-20 bg-white text-center px-6">
  <h2 
    class="text-2xl font-semibold text-gray-800 mb-10"
    data-aos="fade-up"
  >
    Hubungi Saya
  </h2>

  <div class="max-w-3xl mx-auto">
    <form 
      @submit.prevent
      class="bg-gray-50 p-8 rounded-2xl shadow-md space-y-5"
      data-aos="fade-up"
      data-aos-delay="200"
    >
      <!-- Nama -->
      <div class="text-left">
        <label class="block text-sm font-medium text-gray-700 mb-1">Nama</label>
        <input 
          v-model="form.nama"
          type="text" 
          placeholder="Nama lengkap" 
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
          @click="sendToWhatsApp"
          class="flex-1 bg-green-600 text-white py-3 rounded-lg font-medium shadow hover:bg-green-700 transition"
        >
          Kirim via WhatsApp
        </button>

        <!-- Email -->
        <button 
          type="button"
          @click="sendToEmail"
          class="flex-1 bg-pink-600 text-white py-3 rounded-lg font-medium shadow hover:bg-pink-700 transition"
        >
          Kirim via Email
        </button>
      </div>
    </form>
  </div>
</section>


    <!-- Footer -->
    <Footer />
  </main>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import Footer from '@/components/Footer.vue'
import AOS from 'aos'
import 'aos/dist/aos.css'

const form = ref({
  nama: '',
  email: '',
  telepon: '',
  pesan: ''
})

// Kirim via WhatsApp
const sendToWhatsApp = () => {
  if (!form.value.nama || !form.value.email || !form.value.pesan) {
    alert('Mohon isi nama, email, dan pesan!')
    return
  }
  let text = `Halo, nama saya ${form.value.nama}. `
  if (form.value.telepon) text += `No. Telp: ${form.value.telepon}. `
  text += `${form.value.pesan} (Email: ${form.value.email})`

  const url = `https://wa.me/62882000076168?text=${encodeURIComponent(text)}`
  window.open(url, '_blank')
}

// Kirim via Email
const sendToEmail = () => {
  if (!form.value.nama || !form.value.email || !form.value.pesan) {
    alert('Mohon isi nama, email, dan pesan!')
    return
  }
  let body = `Halo, nama saya ${form.value.nama}.\n`
  if (form.value.telepon) body += `No. Telp: ${form.value.telepon}\n`
  body += `${form.value.pesan}\nEmail: ${form.value.email}`

  const mailto = `mailto:intanrm08@gmail.com?subject=Pesan dari ${form.value.nama}&body=${encodeURIComponent(body)}`
  window.location.href = mailto
}


// Import gambar dari assets
import heroImage from '@/assets/hero.jpg'
import rajabanImage from '@/assets/kaligrafi.jpg'
import ciptalaguImage from '@/assets/ciptalagu.jpg'
import musikImage from '@/assets/music.jpg'

const typingText = ref(null)
const selected = ref(null) // untuk modal

// Data Portofolio
const portfolio = [
  {
    id: 1,
    title: "Kaligrafi",
    short: "Kegiatan lomba kaligrafi dalam acara Scout Ramadhan 2024 .",
    full: "Rajaban adalah momen spesial di mana saya menampilkan karya seni dengan nuansa budaya lokal. Acara ini menjadi pengalaman berharga karena melibatkan kolaborasi dan kreativitas.",
    image: rajabanImage,
  },
  {
    id: 2,
    title: "Cipta Lagu",
    short: "Karya lagu hasil kreativitas pribadi.",
    full: "Saya menulis lagu yang terinspirasi dari pengalaman pribadi dan lingkungan sekitar. Proses ini melatih kepekaan rasa sekaligus kemampuan teknis dalam bermusik.",
    image: ciptalaguImage,
  },
  {
    id: 3,
    title: "Musik",
    short: "Eksplorasi musik dalam berbagai genre.",
    full: "Eksplorasi musik dari genre pop, akustik, hingga tradisional. Setiap aransemen memberi warna baru dalam perjalanan seni saya.",
    image: musikImage,
  },
]

// Modal actions
function openModal(item) {
  selected.value = item
}
function closeModal() {
  selected.value = null
}

onMounted(() => {
  // Typing effect motto
  const text = "“Setiap karya kecil punya cerita besar di baliknya.”"
  let i = 0
  const interval = setInterval(() => {
    if (i < text.length) {
      typingText.value.innerText += text.charAt(i)
      i++
    } else {
      clearInterval(interval)
    }
  }, 70)

  // Init AOS
  AOS.init({
    duration: 1000,
    once: true,
  })
})
</script>

<style scoped>
.bg-mint-100 {
  background-color: #D4F1F4;
}
@keyframes fadeIn {
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
}
.animate-fadeIn {
  animation: fadeIn 0.3s ease-out;
}
</style>
