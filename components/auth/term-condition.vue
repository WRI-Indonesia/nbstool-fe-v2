<script lang="ts">
import { useAuthStore } from "@/store/auth";

export default defineNuxtComponent({
  setup() {
    const authStore = useAuthStore();

    return {
      authStore,
    };
  },
});
</script>

<template>
  <section>
    <h5 class="text-center mb-4">KEBIJAKAN PRIVASI NBS TOOL</h5>
    <div
      style="max-height: 70vh"
      class="overflow-y-auto fs-9 mb-3 pr-1"
      :style="{ textAlign: 'justify' }"
    >
      <!-- <p class="fs-7 fw-bold text-center mb-3"></p> -->
      <p>
        Kebijakan Privasi ini merupakan perjanjian yang mengikat secara hukum
        antara Yayasan Institut Sumber Daya Dunia dalam Bahasa Inggris Disebut
        World Resources Institute Foundation (“WRI Indonesia”) dengan pengguna
        NbS Tool (“Anda” atau “Pengguna”). Setiap Pengguna harus menyetujui
        Kebijakan Privasi ini atau harus menolak untuk menggunakan NbS Tool.
      </p>
      <p>
        Kebijakan Privasi merupakan bagian dari Ketentuan Penggunaan yang
        mengatur perolehan, pengumpulan, pengolahan, analisis, penyimpanan,
        penampilan, pengumuman, pengiriman, penyebarluasan, dan pemusnahan Data
        oleh WRI Indonesia dalam rangka penyelenggaraan NbS Tool.
      </p>
      <br />
      <ol>
        <li>
          <span class="fw-semibold">Perolehan dan Pengumpulan Data</span>
          <br />
          <div>
            Data Pengguna yang diperoleh, dikumpulkan, dan disimpan oleh NbS
            Tool berdasarkan Level Penyimpanan Data yang disetujui oleh
            Pengguna:
            <br />
            <br />
            Level 1: Data Pengguna tidak akan disimpan di server NbS Tool, hanya
            diakses oleh Pengguna dalam 1 x 24 jam
            <br />
            <br />

            Level 2: Data pengguna diperoleh, dikumpulkan dan disimpan di server
            NbS Tool untuk dapat digunakan untuk analisis pada setiap fitur NbS
            Tool sesuai dengan kebutuhan dari Pengguna
            <br />
            <br />

            Level 3: Data pengguna diperoleh, dikumpulkan dan disimpan di server
            NbS Tool dapat digunakan untuk analisis pada setiap fitur NbS Tool
            sesuai dengan kebutuhan dari Pengguna dan dapat digunakan oleh WRI
            Indonesia dan institusi yang bermitra dengan WRI dalam skema
            kerjasama SCeNe Coalition, untuk digunakan oleh WRI Indonesia dan
            institusi mitra dalam pengembangan NbS Project bersama pengguna
            sesuai dengan persetujuan pengguna.

            <br />
            <br />

            Data Pengguna yang diperoleh, dikumpulkan, dan disimpan oleh NbS
            Tool melingkupi :

            <br />
            <br />

            <ul>
              <li>
                Data karakteristik pengguna yang meliputi data pribadi seperti
                nama, nama organisasi, lokasi proyek dalam bentuk Shapefile,
                KMZ; kegiatan dan jenis intervensi proyek, dan data lainnya yang
                input melalui form yang ada pada NbS Tool
              </li>
              <li>
                Data terkait proyek yang dikembangkan meliputi data terkait
                biodiversitas, biomass, dan sosial-ekonomi masyarakat setempat ;
                dan
              </li>
              <li>Data keluhan atau aduan atas permasalahan pada NbS Tool.</li>
            </ul>
            <br />
            Perolehan dan Pengumpulan Data Pengguna bersumber dari pengisian
            yang Pengguna lakukan pada NbS Tool.
          </div>
        </li>
        <br />
        <li>
          <span class="fw-semibold">Pengolahan dan Analisis Data</span>
          <br />
          Data Pengguna yang diperoleh dan dikumpulkan NbS Tool akan diolah,
          dianalisis, dan digunakan oleh WRI Indonesia untuk kepentingan sebagai
          berikut:
          <br />
          <br />
          <ul>
            <li>
              Melakukan perhitungan “current condition” untuk penentuan dampak
              terhadap iklim, manusia, dan biodiversitas pada lokasi projek yang
              diberikan oleh pengguna
            </li>
            <li>
              Melakukan perhitungan “Benefits” untuk penentuan dampak terhadap
              iklim, manusia, dan biodiversitas pada lokasi projek yang
              diberikan oleh pengguna
            </li>
            <li>
              Melakukan perhitungan, analisis dan pengembangan dokumen untuk
              pengemanban proyek NbS sesuai dengan template yang dipilih oleh
              pengguna
            </li>
            <li>
              Melakukan pembuat peta tematik sesuai dengan kebutuhan pengguna
            </li>
            <li>
              Melakukan komunikasi dengan Pengguna untuk menyelesaikan
              keluhan/permasalahan, menyampaikan informasi atas perhitungan dan
              analisis kepada Pengguna dan berkomunikasi dengan Pengguna atas
              detail proyek yang dikembangkan oleh Pengguna
            </li>
            <li>
              Melakukan analisis perilaku pengguna NbS Tool untuk meningkatkan
              strategi komunikasi dan kampanye publik untuk Skema dan potensi
              NbS di Southeast Asia.
            </li>
            <li>
              Mendeteksi dan mencegah spam dan pengalaman buruk lainnya, menjaga
              integritas NbS Tool, dan meningkatkan keamanan di dalam dan di
              luar NbS Tool; dan
            </li>
            <li>
              Melakukan kolaborasi penelitian dengan partner peneliti yang
              mendukung skema dan inisiatif pengembangan proyek NbS di Southeast
              Asia
            </li>
          </ul>
          <br />
        </li>
        <li>
          <span class="fw-semibold">Penyimpanan Data</span>
          <br />
          <p>
            Data disimpan dan dikelola dalam server NbS Tool yang terenkripsi
            sesuai dengan sertifikasi keamanan perangkat teknologi informasi
            yang terstandar secara Internasional.
          </p>
          <br />
        </li>
        <li>
          <span class="fw-semibold"
            >Penampilan, Pengumuman, Pengiriman, dan Penyebarluasan Data</span
          >
          <br />
          WRI Indonesia akan menampilkan, mengumumkan, mengirimkan, dan
          menyebarluaskan hasil pengolahan dan analisis Data sebagai berikut:
          <br />
          <br />
          <ul>
            <li>
              Hasil perhitungan emisi, kebutuhan pengimbangan, dan progres
              penanaman serta informasi lainnya terkait dengan administrasi dan
              operasi aplikasi akan dikirimkan dan ditampilkan WRI Indonesia
              kepada setiap Pengguna melalui NbS Tool;
            </li>
            <li>
              Hasil perhitungan emisi dan kebutuhan penyerapan akan ditampilkan,
              diumumkan, dan disebarluaskan kepada masyarakat melalui NbS Tool.
              Informasi rekapitulasi hasil perhitungan ini dapat diakses secara
              umum oleh masyarakat dalam NbS Tool.
            </li>
          </ul>
          <br />
        </li>
        <li>
          <span class="fw-semibold">Akses dan Perubahan Data</span>
          <br />
          <p>
            Pengguna dapat meminta akses terhadap Data yang WRI Indonesia simpan
            dengan menghubungi WRI Indonesia melalui alamat yang tercantum di
            akhir Kebijakan Privasi ini. Pengguna juga dapat meminta untuk
            memperbaiki atau mengubah Data nya dalam NbS Tool. WRI Indonesia
            berhak untuk menolak permintaan yang melawan hukum dan berdasarkan
            hukum yang berlaku. Permintaan perbaikan atau perubahan Data dapat
            dilakukan dengan menghubungi WRI Indonesia melalui alamat yang
            tercantum di akhir Kebijakan Privasi ini.
          </p>
          <br />
        </li>
        <li>
          <span class="fw-semibold">Pemusnahan Data</span>
          <br />
          Data Pengguna akan dimusnahkan oleh WRI Indonesia jika:
          <br />
          <br />
          <ol>
            <li>
              NbS Tool tidak digunakan oleh Pengguna dalam waktu 5 (lima) tahun
              sejak hari terakhir Pengguna menggunakan NbS Tool.
            </li>
            <li>
              Pengguna mengajukan permintaan pemusnahan Data miliknya melalui
              Fitur Penghapusan Akun.
            </li>
          </ol>
          <br />
          Pemusnahan berarti Data Pengguna yang tersimpan di basis data WRI
          Indonesia, akan dihapus secara permanen, termasuk yang dalam bentuk
          elektronik maupun tidak. Penghapusan Data Pengguna hanya dilakukan
          kepada data karakteristik personal Pengguna yang meliputi nama,
          tanggal lahir, alamat tempat tinggal, dan pendapatan. WRI Indonesia
          akan mempertahankan data perjalanan Pengguna, data jumlah emisi yang
          dihasilkan, sumber emisi, dan hasil analisisnya secara anonim yang
          tidak terasosiasi kepada Pengguna. Data mengenai emisi ini akan
          digunakan oleh WRI Indonesia untuk mengembangan skema dan inisiatif
          perhitungan, pengurangan, dan penyerapan emisi sektor transportasi.
        </li>
        <br />
        <li>
          <span class="fw-semibold">Penutup</span>
          <br />
          <p class="fw-bold">
            Kebijakan Privasi ini merupakan bagian yang tidak terpisahkan dengan
            Ketentuan Penggunaan. Dengan menyetujui Ketentuan Penggunaan,
            Pengguna telah menyetujui Kebijakan Privasi ini. Persetujuan berarti
            Pengguna mengakui bahwa Pengguna telah membaca, memahami, menerima,
            dan menyetujui untuk terikat dengan Kebijakan Privasi ini.
          </p>
          <br />
          <p>
            Anda memahami dan setuju bahwa WRI Indonesia dapat mengubah isi
            Kebijakan Privasi kapan saja. WRI Indonesia akan memberikan Anda
            pemberitahuan terhadap perubahan tersebut melalui NbS Tool. Oleh
            karena itu, Anda bertanggung jawab untuk membaca pemberitahuan
            tersebut secara teliti. Jika Anda tidak menyetujui
            perubahan-perubahan tersebut, Anda harus menghentikan penggunaan NbS
            Tool.<span class="fw-bold">
              Penggunaan secara terus menerus Anda atas Layanan setelah adanya
              setiap perubahan atas Ketentuan Penggunaan, akan dianggap sebagai
              penerimaan terhadap setiap perubahan tersebut, dan merupakan
              perjanjian yang mengikat Anda secara hukum.</span
            >
          </p>
        </li>
        <br />
        <li>
          <span class="fw-semibold"> Kontak WRI Indonesia </span>
          <br />
          <p>
            Jika Anda memiliki pertanyaan terkait Kebijakan Privasi ini atau
            ingin mengajukan permintaan akses atau perbaikan/perubahan Data ,
            silahkan hubungi info@scenecoalition.org
          </p>
        </li>
      </ol>
    </div>
    <div class="fs-8 mt-4">
      <button
        class="btn btn-sm btn-green-primary rounded-pill w-full"
        @click="() => authStore.handleCurrent('SIGN UP')"
      >
        Close
      </button>
    </div>
  </section>
</template>
