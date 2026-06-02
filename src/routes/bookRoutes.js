const express = require('express');
const router = express.Router();

// Data buku awal (In-Memory Database)
let books = [
  { id: 1, title: "Insecurity Is My Name", author: "Alvi Syahrin ", price: 95000, stock: 10 },
  { id: 2, title: "Filosofi Teras", author: "Hendry Manampiring", price: 125000, stock: 5 }
];

// 1. GET /books - Mengembalikan semua data buku
router.get('/', (req, res) => {
  res.status(200).json(books);
});

// 2. GET /books/:id - Mengembalikan satu buku berdasarkan ID
router.get('/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const book = books.find(b => b.id === bookId);

  if (!book) {
    return res.status(404).json({ message: `Buku dengan ID ${bookId} tidak ditemukan` });
  }

  res.status(200).json(book);
});

// 3. POST /books - Menambahkan buku baru
router.post('/', (req, res) => {
  const { title, author, price, stock } = req.body;

  // Validasi input sederhana
  if (!title || !author || price === undefined || stock === undefined) {
    return res.status(400).json({ message: "Data buku tidak lengkap" });
  }

  const newBook = {
    id: books.length > 0 ? books[books.length - 1].id + 1 : 1, // Auto-increment ID
    title,
    author,
    price: Number(price),
    stock: Number(stock)
  };

  books.push(newBook);
  res.status(201).json({ message: "Buku berhasil ditambahkan", data: newBook });
});

// 4. PUT /books/:id - Memperbarui data buku berdasarkan ID
router.put('/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const { title, author, price, stock } = req.body;
  
  const bookIndex = books.findIndex(b => b.id === bookId);

  if (bookIndex === -1) {
    return res.status(404).json({ message: `Buku dengan ID ${bookId} tidak ditemukan` });
  }

  // Update data jika dikirim di body, jika tidak gunakan data lama
  books[bookIndex] = {
    id: bookId,
    title: title || books[bookIndex].title,
    author: author || books[bookIndex].author,
    price: price !== undefined ? Number(price) : books[bookIndex].price,
    stock: stock !== undefined ? Number(stock) : books[bookIndex].stock
  };

  res.status(200).json({ message: "Buku berhasil diperbarui", data: books[bookIndex] });
});

// 5. DELETE /books/:id - Menghapus buku berdasarkan ID
router.delete('/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const bookIndex = books.findIndex(b => b.id === bookId);

  if (bookIndex === -1) {
    return res.status(404).json({ message: `Buku dengan ID ${bookId} tidak ditemukan` });
  }

  // Hapus dari array
  books.splice(bookIndex, 1);
  res.status(200).json({ message: `Buku dengan ID ${bookId} berhasil dihapus` });
});

module.exports = router;