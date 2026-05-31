// Impor modul readline bawaan Node.js untuk menangani input dari terminal
const readline = require("readline");
// Buat interface untuk membaca input dan menulis output
const rl = readline.createInterface({
 input: process.stdin,
 output: process.stdout
});
// Array sebagai penyimpanan data buku sementara
let daftarBuku = [];
// Fungsi untuk menambah buku ke dalam daftar
function tambahBuku(judul, penulis) {
    const buku = {
        id: daftarBuku.length + 1,
        judul: judul,
        penulis: penulis
    };
    daftarBuku.push(buku);
    console.log(`\nBuku "${judul}" berhasil ditambahkan.`);
}

// Fungsi untuk menampilkan semua buku
function tampilkanBuku() {
    console.log("\n===== DAFTAR BUKU =====");
    if (daftarBuku.length === 0) {
        console.log("Belum ada buku dalam daftar.");
    } else {
        daftarBuku.forEach((buku) => {
            console.log(`${buku.id}. ${buku.judul} - ${buku.penulis}`);
        });
    }
 console.log("=======================");
}

function cariBuku(judulYangDicari) {
  console.log("\n===== HASIL PENCARIAN BUKU =====");
  
  // untuk mencari buku yang judulnya sama 
  const bukuDitemukan = daftarBuku.find(
    (buku) => buku.judul.toLowerCase() === judulYangDicari.toLowerCase()
  );

  if (bukuDitemukan) {
    console.log('✅ Buku Ditemukan!');
    console.log(`ID      : ${bukuDitemukan.id}`);
    console.log(`Judul   : ${bukuDitemukan.judul}`);
    console.log(`Penulis : ${bukuDitemukan.penulis}`);
  } else {
    console.log(`❌ Maaf, buku dengan judul "${judulYangDicari}" tidak ditemukan.`);
  }
  console.log('=================================');
}

// Fungsi simulasi mengambil data buku dari server (async)
function ambilDataBuku() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Data berhasil dimuat dari server.");
        }, 1500);
    });
}

// Fungsi utama untuk menjalankan aplikasi
async function main() {
  console.log("===== APLIKASI MANAJEMEN BUKU =====");
  const pesan = await ambilDataBuku();
  console.log(pesan);

  function inputBukuLoop() {
    rl.question("\nMasukkan judul buku: ", (judul) => {
        if (!judul || judul.trim() === "") {
            console.log("❌ Error: Judul buku tidak boleh kosong! Silakan isi kembali.");
            return inputBukuLoop(); 
            }
        rl.question("Masukkan nama penulis: ", (penulis) => {
        // jika penulis kosong, maka diisi "Anonim" 
        const namaPenulis = (!penulis || penulis.trim() === "") ? "Anonim" : penulis;
        tambahBuku(judul, namaPenulis);
        
        // kode untuk jika mau menambahkan buku
        rl.question("\nMau tambah buku lagi? (y/n): ", (jawaban) => {
          if (jawaban.toLowerCase() === "y") {
            inputBukuLoop(); // Mengulang perulangan untuk buku berikutnya
          } else {
            tampilkanBuku();
            if (daftarBuku.length > 0) {
              cariBuku(daftarBuku[0].judul);
            }

            rl.close(); 
          }
        });
    });
});
  }
  inputBukuLoop();
}
main();
