const materi = [
  {
    judul: "1. Pengenalan MySQL",
    isi: `<p>MySQL adalah sistem manajemen database yang digunakan untuk menyimpan, mengatur, dan mengambil data. MySQL sering digunakan pada aplikasi dan website.</p><p>Database membantu data tersimpan dengan lebih teratur sehingga mudah dicari dan diperbarui.</p>`
  },
  {
    judul: "2. Database dan Tabel",
    isi: `<p><b>Database</b> adalah tempat untuk menyimpan kumpulan data. Di dalam database terdapat tabel.</p><p><b>Tabel</b> digunakan untuk menyusun data dalam bentuk baris dan kolom. Contohnya tabel siswa yang berisi nama, kelas, dan alamat.</p>`
  },
  {
    judul: "3. Tipe Data",
    isi: `<p>Tipe data menentukan jenis nilai yang dapat disimpan pada suatu kolom.</p><ul><li><b>INT</b>: bilangan bulat.</li><li><b>VARCHAR</b>: teks dengan panjang tertentu.</li><li><b>DATE</b>: tanggal.</li><li><b>TEXT</b>: teks yang lebih panjang.</li></ul>`
  },
  {
    judul: "4. Membuat Database",
    isi: `<p>Perintah <b>CREATE DATABASE</b> digunakan untuk membuat database baru.</p><pre><code>CREATE DATABASE sekolah;</code></pre><p>Contoh tersebut membuat database dengan nama sekolah.</p>`
  },
  {
    judul: "5. Membuat Tabel",
    isi: `<p>Perintah <b>CREATE TABLE</b> digunakan untuk membuat tabel di dalam database.</p><pre><code>CREATE TABLE siswa (\n  id INT,\n  nama VARCHAR(50),\n  kelas VARCHAR(20)\n);</code></pre>`
  },
  {
    judul: "6. Menambahkan Data",
    isi: `<p>Perintah <b>INSERT INTO</b> digunakan untuk memasukkan data ke dalam tabel.</p><pre><code>INSERT INTO siswa (id, nama, kelas)\nVALUES (1, 'Andi', 'XI RPL');</code></pre>`
  },
  {
    judul: "7. Menampilkan Data",
    isi: `<p>Perintah <b>SELECT</b> digunakan untuk menampilkan data dari tabel.</p><pre><code>SELECT * FROM siswa;</code></pre><p>Tanda bintang (*) berarti menampilkan semua kolom.</p>`
  },
  {
    judul: "8. Mengubah Data",
    isi: `<p>Perintah <b>UPDATE</b> digunakan untuk mengubah data yang sudah ada. Gunakan WHERE agar hanya data yang dimaksud yang berubah.</p><pre><code>UPDATE siswa\nSET kelas = 'XII RPL'\nWHERE id = 1;</code></pre>`
  },
  {
    judul: "9. Menghapus Data",
    isi: `<p>Perintah <b>DELETE</b> digunakan untuk menghapus baris data dari tabel.</p><pre><code>DELETE FROM siswa\nWHERE id = 1;</code></pre><p>Perhatikan penggunaan WHERE agar tidak menghapus semua data.</p>`
  }
];

const daftarMateri = document.getElementById("daftarMateri");
const judulMateri = document.getElementById("judulMateri");
const isiMateri = document.getElementById("isiMateri");

function tampilkanMateri(index) {
  judulMateri.textContent = materi[index].judul;
  isiMateri.innerHTML = materi[index].isi;

  document.querySelectorAll(".materi-item").forEach((tombol, i) => {
    tombol.classList.toggle("aktif", i === index);
  });
}

materi.forEach((item, index) => {
  const tombol = document.createElement("button");
  tombol.className = "materi-item";
  tombol.textContent = item.judul;
  tombol.addEventListener("click", () => tampilkanMateri(index));
  daftarMateri.appendChild(tombol);
});

tampilkanMateri(0);

document.querySelectorAll(".jawaban").forEach((tombol) => {
  tombol.addEventListener("click", () => {
    const hasil = document.getElementById("hasilKuis");
    if (tombol.dataset.benar === "true") {
      hasil.textContent = "Benar! SELECT digunakan untuk menampilkan data.";
      hasil.style.color = "green";
    } else {
      hasil.textContent = "Belum tepat. Coba pilih jawaban lain.";
      hasil.style.color = " #a33";
    }
  });
});
