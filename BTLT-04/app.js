const express = require('express');
const { engine } = require('express-handlebars');
const path = require('path');

const app = express();
const port = 3000;

// --- Middleware ---
// 1. Cấu hình để phục vụ file tĩnh (CSS, JS) từ thư mục 'public' [cite: 313, 318]
app.use(express.static(path.join(__dirname, 'public')));

// 2. Middleware để xử lý dữ liệu form (POST)
// Giúp đọc dữ liệu từ req.body
app.use(express.urlencoded({ extended: true }));

// --- Cấu hình Template Engine (Handlebars) --- [cite: 365-369]
app.engine('hbs', engine({
    extname: '.hbs', // Sử dụng đuôi file .hbs
    defaultLayout: 'main', // Tên file layout mặc định
    layoutsDir: path.join(__dirname, 'views/layouts') // Đường dẫn đến layout
}));
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views')); // Đường dẫn đến thư mục views

// --- Routes ---
// Import và sử dụng file routes
const conferenceRoutes = require('./routes/conference.routes');
app.use('/', conferenceRoutes); // Gắn routes vào ứng dụng

// --- Khởi động Server --- [cite: 283]
app.listen(port, () => {
    console.log(`Server đang chạy tại http://localhost:${port}`);
});