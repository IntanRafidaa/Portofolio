<template>
  <div class="min-h-screen bg-gradient-to-b from-pink-50 via-white to-pink-100 text-gray-800 font-sans flex flex-col">
    <div class="flex-1 max-w-6xl mx-auto px-6 pt-28 pb-12">
      <!-- Judul -->
      <h1 
        class="text-2xl md:text-3xl font-bold text-center text-pink-600 mb-12" 
        data-aos="fade-down"
      >
        Portfolio Kegiatan & Prestasi
      </h1>

      <!-- Grid Portfolio -->
      <div class="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div 
          v-for="(item, index) in portfolio" 
          :key="item.title"
          @click="openModal(item)"
          class="relative bg-white rounded-2xl overflow-hidden shadow hover:shadow-xl cursor-pointer transform transition duration-500 hover:scale-105"
          :data-aos="getAnimation(index)" 
          :data-aos-delay="index * 150"
        >
          <!-- Gambar -->
          <img :src="item.img" :alt="item.title" class="w-full h-44 object-cover" />

          <!-- Info -->
          <div class="p-4">
            <h2 class="text-lg font-semibold text-pink-500 mb-1">{{ item.title }}</h2>
            <p class="text-gray-600 text-sm line-clamp-2">{{ item.short }}</p>
          </div>

          <!-- Overlay hover -->
          <div class="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-15 transition duration-300 rounded-2xl"></div>
        </div>
      </div>
    </div>

    <!-- Modal -->
    <div 
      v-if="selected" 
      class="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 px-4"
      @click.self="closeModal"
      data-aos="fade-in"
    >
      <div 
        class="relative bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl max-w-3xl w-full p-6 overflow-y-auto max-h-[90vh]" 
        data-aos="zoom-in" 
        data-aos-delay="200"
      >
        <!-- Tombol Close -->
        <button 
          @click="closeModal" 
          class="absolute top-3 right-3 w-10 h-10 flex items-center justify-center rounded-full bg-pink-500 text-white hover:bg-pink-600 transition"
          data-aos="fade-left"
          data-aos-delay="300"
        >
          ✕
        </button>

        <!-- Gambar -->
        <div class="flex justify-center mb-6" data-aos="fade-up">
          <img 
            :src="selected.img" 
            :alt="selected.title" 
            class="w-full max-h-[65vh] object-contain rounded-xl shadow-lg"
          />
        </div>

        <!-- Info -->
        <div class="text-center" data-aos="fade-up" data-aos-delay="200">
          <h3 class="text-xl font-bold text-pink-600 mb-2">{{ selected.title }}</h3>
          <div class="w-16 h-1 bg-pink-400 mx-auto mb-4 rounded"></div>
          <p class="text-gray-700 text-sm leading-relaxed px-2 md:px-6 whitespace-pre-line">
            {{ selected.desc }}
          </p>
        </div>
      </div>
    </div>

    <!-- Footer -->
    <Footer />
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue"
import Footer from "@/components/Footer.vue"
import AOS from "aos"
import "aos/dist/aos.css"

// Import gambar
import ciptaLagu from "@/assets/ciptalagu.jpg"
import rajaban from "@/assets/kaligrafi.jpg"
import dance from "@/assets/dance.jpg"
import music from "@/assets/music.jpg"
import kabaret from "@/assets/kabaret.jpg"
import menggambar from "@/assets/menggambar.jpg"

const selected = ref(null)

const portfolio = [
  { 
    title: "Lomba Cipta Lagu", 
    img: ciptaLagu, 
    short: "Juara lomba cipta lagu tingkat kabupaten (SMK).",
    desc: "Pengalaman mengikuti lomba cipta lagu tingkat kabupaten adalah salah satu momen yang sangat berkesan. Lagu yang saya buat lahir dari pengalaman pribadi dan perasaan yang saya tuangkan dalam lirik serta melodi. Persiapan membutuhkan waktu yang cukup panjang, mulai dari penulisan lirik, pengaturan nada, hingga latihan vokal. Saat akhirnya tampil, rasa gugup bercampur bangga karena karya kecil saya bisa diapresiasi dan bahkan meraih juara. Hal ini memberi saya keyakinan bahwa musik adalah bahasa universal yang bisa menyentuh hati banyak orang."
  },
  { 
    title: "Kaligrafi", 
    img: rajaban, 
    short: "Kegiatan kaligrafi dalam acara Rajaban di sekolah.",
    desc: "Dalam acara Rajaban di sekolah, saya berkesempatan menampilkan karya kaligrafi yang menjadi salah satu bentuk seni Islami yang saya sukai. Membuat kaligrafi bukan hanya tentang menulis indah, tetapi juga melatih kesabaran, ketelitian, dan ketenangan hati. Setiap goresan kuas saya niatkan sebagai bentuk ibadah dan pengabdian. Hasil karya yang dipajang di acara membuat saya merasa bangga sekaligus rendah hati karena bisa ikut menyemarakkan kegiatan keagamaan di sekolah."
  },
  { 
    title: "Modern Dance", 
    img: dance, 
    short: "Penampilan dance modern di SMP.",
    desc: "Sejak SMP, saya sudah aktif di kegiatan seni tari modern. Dance bagi saya adalah cara mengekspresikan diri melalui gerakan tubuh yang penuh energi. Saat tampil di acara sekolah, saya merasakan adrenalin dan semangat yang membakar, terlebih ketika mendapat tepuk tangan dari penonton. Latihan rutin bersama tim juga mengajarkan saya arti kerja sama, disiplin, dan percaya diri. Dance bukan hanya hiburan, tapi juga wadah untuk menyalurkan bakat dan menjaga kebugaran."
  },
  { 
    title: "Musik & Vokal", 
    img: music, 
    short: "Tampil bernyanyi & bermain alat musik di acara sekolah.",
    desc: "Bernyanyi dan bermain musik adalah dua hal yang selalu membuat saya merasa hidup. Saat tampil di acara sekolah, saya tidak hanya menghibur, tetapi juga belajar bagaimana menyampaikan pesan lewat suara dan nada. Membawakan lagu di depan orang banyak memang menantang, tapi setiap nada yang keluar adalah bentuk keberanian. Musik mengajarkan saya arti ekspresi, kejujuran, dan keberanian untuk tampil apa adanya di hadapan orang lain."
  },
  { 
    title: "Kabaret", 
    img: kabaret, 
    short: "Beberapa kali jadi pemeran utama kabaret sekolah.",
    desc: "Kabaret adalah salah satu pengalaman seni yang paling menyenangkan bagi saya. Menjadi pemeran utama bukan hanya tentang menghafal dialog, tetapi juga tentang membangun emosi, ekspresi, dan interaksi dengan lawan main. Persiapan latihan kabaret seringkali melelahkan, tapi ketika lampu panggung menyala, semua rasa lelah terbayar dengan tawa dan apresiasi penonton. Kabaret mengajarkan saya arti keberanian, improvisasi, dan pentingnya kerja sama tim."
  },
  { 
    title: "Menggambar Abstrak", 
    img: menggambar, 
    short: "Saya suka menggambar abstrak untuk meluapkan emosi.",
    desc: "Menggambar abstrak adalah cara saya meluapkan perasaan yang sulit diungkapkan dengan kata-kata. Setiap garis dan warna memiliki makna emosional tersendiri. Kadang saya menggambar saat merasa bahagia, kadang saat sedih, dan hasilnya selalu berbeda. Abstrak memberi kebebasan penuh tanpa aturan baku, sehingga saya bisa menciptakan dunia sendiri di atas kertas. Dari sini saya belajar bahwa seni adalah ruang pribadi untuk mengenal diri lebih dalam."
  },
]

function openModal(item) {
  selected.value = item
}
function closeModal() {
  selected.value = null
}

function getAnimation(index) {
  const animations = ["fade-up", "zoom-in", "flip-left"]
  return animations[index % animations.length]
}

onMounted(() => {
  AOS.init({
    duration: 1200,
    easing: "ease-in-out",
    offset: 100,
    delay: 100,
    once: true,
  })
})
</script>
