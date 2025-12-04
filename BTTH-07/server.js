// server.js

// --- 1. IMPORT CÁC MODULE CẦN THIẾT ---
import express from 'express';
import { create } from 'express-handlebars';
import path from 'path';
import { fileURLToPath } from 'url';
import Handlebars from 'handlebars'; // <-- Fix lỗi SafeString

// --- 2. IMPORT CÁC ROUTER ---
import homeRouter from './routers/home.r.js';
import categoryRouter from './routers/category.r.js';
import productRouter from './routers/product.r.js';

// --- 3. KHỞI TẠO APP VÀ CÁC BIẾN CƠ BẢN ---
const app = express();
const port = 3000; // <-- Fix lỗi 'port is not defined'

// Cấu hình __dirname cho ES Module
const _filename = fileURLToPath(import.meta.url);
const _dirname = path.dirname(_filename);

// --- 4. CẤU HÌNH HANDLEBARS (TEMPLATE ENGINE) ---
const hbs = create({
    extname: '.hbs',
    layoutsDir: 'views/layouts/',
    defaultLayout: 'main',
    partialsDir: 'views/partials/', // <-- Fix lỗi 'partial not found'
    
    // Thêm helper 'pagination'
    helpers: {
        pagination: function(totalPages, currentPage, url) {
            let result = '<ul class="pagination">';
            
            // Nút "Previous"
            const prevUrl = `${url}?page=${currentPage - 1}`;
            if (currentPage > 1) {
                result += `<li class="page-item"><a class="page-link" href="${prevUrl}">Previous</a></li>`;
            } else {
                result += `<li class="page-item disabled"><a class="page-link" href="#">Previous</a></li>`;
            }

            // Các nút số trang
            for (let i = 1; i <= totalPages; i++) {
                const active = (i === currentPage) ? 'active' : '';
                const pageUrl = `${url}?page=${i}`;
                result += `<li class="page-item ${active}">
                                <a class="page-link" href="${pageUrl}">${i}</a>
                           </li>`;
            }

            // Nút "Next"
            const nextUrl = `${url}?page=${currentPage + 1}`;
            if (currentPage < totalPages) {
                result += `<li class="page-item"><a class="page-link" href="${nextUrl}">Next</a></li>`;
            } else {
                result += `<li class="page-item disabled"><a class="page-link" href="#">Next</a></li>`;
            }

            result += '</ul>';
            
            // <-- Fix lỗi 'SafeString is not a constructor'
            return new Handlebars.SafeString(result); 
        }
    }
});

app.engine('.hbs', hbs.engine);
app.set('view engine', '.hbs');
app.set('views', './views');

// --- 5. CẤU HÌNH STATIC FILES (CSS, JS, HÌNH ẢNH) ---
app.use('/imgs', express.static(path.join(_dirname, 'assets/imgs')));
app.use(express.static(path.join(_dirname, 'public'))); // Phục vụ thư mục 'public' (cho file pagination.js)

// --- 6. CẤU HÌNH ROUTERS ---
app.use('/', homeRouter);
app.use('/categories', categoryRouter);
app.use('/products', productRouter);

// --- 7. KHỞI ĐỘNG SERVER ---
// Dòng này phải ở CUỐI CÙNG
app.listen(port, () => {
    console.log(`Example app listening on port http://localhost:${port}`);
});