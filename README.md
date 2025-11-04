# AI Chatbot

Sebuah chatbot sederhana yang dibangun dengan Node.js, Express, dan Google's Gemini AI API. Aplikasi ini menyediakan antarmuka chat yang interaktif dimana pengguna dapat berkomunikasi dengan AI.

## Fitur

- Interface chat yang responsif
- Integrasi dengan Gemini AI API
- Real-time responses
- Penanganan error yang baik
- Interface web yang menggunakan EJS templating

## Teknologi yang Digunakan

- Node.js
- Express.js
- EJS (Embedded JavaScript templating)
- Google Gemini AI API
- Body Parser
- Dotenv untuk environment variables

## Prasyarat

Sebelum menjalankan aplikasi ini, pastikan Anda telah menginstall:

- Node.js (versi terbaru)
- NPM (Node Package Manager)
- Google Gemini API key

## Instalasi

1. Clone repository ini:
   ```bash
   git clone [url-repository]
   cd ai-chatbot
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Buat file `.env` di root directory dan tambahkan API key Anda:
   ```
   GOOGLE_API_KEY=your_api_key_here
   ```

## Cara Menjalankan

1. Start server:
   ```bash
   npm start
   ```

2. Buka browser dan akses:
   ```
   http://localhost:3000
   ```

## Struktur Project

```
ai-chatbot/
│
├── app.js              # Entry point aplikasi
├── package.json        # Dependencies dan konfigurasi project
├── config/
│   └── gemini.js      # Konfigurasi Gemini AI
├── public/
│   └── style.css      # File CSS untuk styling
└── views/
    ├── chat.ejs       # Template halaman chat
    └── layout.ejs     # Layout template utama
```

## Kontribusi

Kontribusi sangat diterima! Untuk berkontribusi:

1. Fork repository
2. Buat branch baru (`git checkout -b fitur-baru`)
3. Commit perubahan (`git commit -am 'Menambah fitur baru'`)
4. Push ke branch (`git push origin fitur-baru`)
5. Buat Pull Request

## License

[MIT License](LICENSE)