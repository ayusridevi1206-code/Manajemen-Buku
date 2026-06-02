const express = require('express');
const bookRoutes = require('./routes/bookRoutes');

const app = express();

// 1. Middleware utama
app.use(express.json());

// 2. Routing API
app.use('/books', bookRoutes);

// 3. Middleware 404 jika rute tidak ketemu
app.use((req, res, next) => {
  res.status(404).json({
    status: 'fail',
    message: `Rute ${req.originalUrl} dengan method ${req.method} tidak ditemukan!`
  });
});

// 4. Global Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    status: 'error',
    message: err.message || 'Terjadi kesalahan internal pada server'
  });
});

// 5. Jalankan port langsung di sini sesuai gambar modulmu
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;