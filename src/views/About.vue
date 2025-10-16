<template>
  <div class="min-h-screen bg-gradient-to-b from-blue-50 via-indigo-50 to-white text-gray-800 font-sans">
    <div class="max-w-5xl mx-auto px-6 py-16">
      <!-- Judul -->
      <h1
        class="text-4xl font-extrabold text-center text-blue-700 mb-14 tracking-wide"
        data-aos="fade-down"
      >
        Tentang Saya
      </h1>

      <div class="grid md:grid-cols-2 gap-12 items-start">
        <!-- Profile Card (Foto + Biodata + Sosmed) -->
        <div
          class="bg-gradient-to-br from-white via-blue-50 to-indigo-50 shadow-lg rounded-3xl p-8 flex flex-col items-center space-y-6 border border-blue-100"
          data-aos="fade-right"
        >
          <!-- Foto -->
          <img
            :src="profile"
            alt="Profile"
            class="w-40 h-40 rounded-full object-cover shadow-md border-4 border-white transform hover:scale-105 transition-transform duration-500"
          />

          <!-- Biodata -->
          <div class="text-center">
            <h2 class="text-2xl font-bold text-blue-600 mb-2">
              Intan Rafida Mulyani
            </h2>
            <p class="text-gray-600 text-sm leading-relaxed">
              Pelajar SMK Negeri Situraja <br />
              Lahir: 14 April 2008 <br />
              Domisili: Sumedang
            </p>
          </div>

          <!-- Divider -->
          <div class="w-16 h-0.5 bg-blue-200 my-2"></div>

          <!-- Sosial Media -->
          <div class="flex space-x-5">
            <a
              href="https://instagram.com/username"
              target="_blank"
              class="w-11 h-11 flex items-center justify-center rounded-full bg-pink-100 text-pink-600 hover:bg-pink-200 shadow hover:shadow-lg transition-all duration-300 hover:scale-110"
            >
              <i class="fab fa-instagram text-lg"></i>
            </a>
            <a
              href="https://tiktok.com/@username"
              target="_blank"
              class="w-11 h-11 flex items-center justify-center rounded-full bg-gray-100 text-black hover:bg-gray-200 shadow hover:shadow-lg transition-all duration-300 hover:scale-110"
            >
              <i class="fab fa-tiktok text-lg"></i>
            </a>
            <a
              href="https://youtube.com/@username"
              target="_blank"
              class="w-11 h-11 flex items-center justify-center rounded-full bg-red-100 text-red-600 hover:bg-red-200 shadow hover:shadow-lg transition-all duration-300 hover:scale-110"
            >
              <i class="fab fa-youtube text-lg"></i>
            </a>
          </div>
        </div>

        <!-- Kanan: Skill & Organisasi -->
        <div>
          <!-- Skill/Minat -->
          <h3 class="text-xl font-semibold text-blue-500 mb-4" data-aos="fade-left">
            Skill & Hobi
          </h3>
          <div class="space-y-4 mb-8">
            <div
              v-for="(skill, index) in skills"
              :key="index"
              data-aos="fade-left"
              :data-aos-delay="100 * index"
            >
              <p class="text-gray-700 mb-1 text-sm">
                {{ skill.name }} {{ skill.icon }}
              </p>
              <div class="w-full bg-gray-200 rounded-full h-3">
                <div
                  class="bg-blue-500 h-3 rounded-full transition-all duration-1000"
                  :style="{ width: skill.percent + '%' }"
                ></div>
              </div>
            </div>
          </div>

          <!-- Organisasi -->
          <div data-aos="fade-up" data-aos-delay="200">
            <h3 class="text-xl font-semibold text-blue-500 mb-3">
              Organisasi & Ekskul
            </h3>
            <ul class="list-disc list-inside text-gray-700 space-y-1 text-sm">
              <li>OSIS</li>
              <li>PMR (Palang Merah Remaja)</li>
              <li>IRMA</li>
              <li>Ekskul Seni Akustik</li>
              <li>English Club</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
    <!-- Footer -->
    <Footer />
  </div>
</template>

<script setup>
import profile from "@/assets/profile.jpg"
import Footer from '@/components/Footer.vue'

const skills = [
  { name: "Menggambar", icon: "🎨", percent: 90 },
  { name: "Menari", icon: "💃", percent: 80 },
  { name: "Bernyanyi", icon: "🎤", percent: 85 },
  { name: "Main Alat Musik", icon: "🎸", percent: 70 },
]
</script>

<style scoped>
/* Animasi progress bar */
div > div > div {
  transition: width 1s ease-in-out;
}
</style>
