import app from './app.ts';

// NOTE Entry point aplikasi (tempat app.listen dijalankan)

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server Express + Prisma + TS berjalan di http://localhost:${PORT}`);
});