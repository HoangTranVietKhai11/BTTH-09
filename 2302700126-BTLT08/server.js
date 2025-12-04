const express = require('express');
const session = require('express-session');
const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const bcrypt = require('bcrypt');
const { createClient } = require('@supabase/supabase-js');
const path = require('path');

// --- CẤU HÌNH ---
const app = express();
const PORT = 3001;

// Thông tin Supabase (Lấy từ code cũ của bạn)
const SUPABASE_URL = 'https://rdxjubugksefvnsqxkcp.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJkeGp1YnVna3NlZnZuc3F4a2NwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ2NjQ1NjksImV4cCI6MjA4MDI0MDU2OX0.6ScTgqUpvhssUN5MJ1EBAg-pWv2lRb9wM_6LDAAXXcU';

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

// --- MIDDLEWARE ---
// Xử lý dữ liệu form (JSON và URL-encoded)
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Phục vụ file tĩnh (css, js client)
app.use(express.static(path.join(__dirname, 'public')));

// Cấu hình Session
app.use(session({
    secret: 'secret_key_cua_ban_o_day', // Chuỗi bí mật để mã hóa session
    resave: false,
    saveUninitialized: false,
    cookie: { 
        secure: false, // Để false nếu chạy localhost (http), lên host (https) thì để true
        maxAge: 30 * 60 * 1000 // Mặc định hết hạn sau 30 phút
    }
}));

// Khởi chạy Passport
app.use(passport.initialize());
app.use(passport.session());

// --- PASSPORT CONFIG (Chiến lược xác thực) ---
passport.use(new LocalStrategy(
    { usernameField: 'email' }, // Báo cho passport biết ta dùng 'email' thay vì 'username'
    async (email, password, done) => {
        try {
            // 1. Tìm user trong DB theo email
            const { data: users, error } = await supabase
                .from('users')
                .select('*')
                .eq('email', email)
                .limit(1);

            if (error) return done(error);
            if (!users || users.length === 0) {
                return done(null, false, { message: 'Email không tồn tại.' });
            }

            const user = users[0];

            // 2. Kiểm tra xem user có password chưa (do migration từ bài cũ lên)
            if (!user.password) {
                return done(null, false, { message: 'Tài khoản này chưa thiết lập mật khẩu.' });
            }

            // 3. So sánh mật khẩu (Hash)
            const match = await bcrypt.compare(password, user.password);
            if (!match) {
                return done(null, false, { message: 'Sai mật khẩu.' });
            }

            // 4. Đăng nhập thành công -> trả về user
            return done(null, user);

        } catch (err) {
            return done(err);
        }
    }
));

// Serialize: Lưu ID của user vào session
passport.serializeUser((user, done) => {
    done(null, user.id);
});

// Deserialize: Lấy ID từ session -> Tìm user trong DB
passport.deserializeUser(async (id, done) => {
    try {
        const { data, error } = await supabase.from('users').select('*').eq('id', id).single();
        done(error, data);
    } catch (err) {
        done(err, null);
    }
});

// Middleware kiểm tra: Nếu chưa đăng nhập thì đá về trang login
// Tìm hàm này trong server.js và thay thế nội dung:
function isAuthenticated(req, res, next) {
    if (req.isAuthenticated()) {
        return next();
    }
    
    // NẾU LÀ GỌI API: Trả về lỗi JSON để app.js xử lý
    if (req.originalUrl.startsWith('/api/')) {
        return res.status(401).json({ error: 'Unauthorized', message: 'Phiên đăng nhập hết hạn' });
    }

    // NẾU LÀ TRUY CẬP TRANG WEB: Chuyển hướng về login
    res.redirect('/login.html');
}
// --- ROUTES (Đường dẫn) ---

// 1. Trang chủ (Yêu cầu đăng nhập)
app.get('/', isAuthenticated, (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// 2. API lấy dữ liệu user (Dành cho file app.js gọi)
app.get('/api/users', isAuthenticated, async (req, res) => {
    const { data, error } = await supabase
        .from('users')
        .select('id, first_name, last_name, email, avatar') // Không trả về password
        .order('id', { ascending: true });

    if (error) return res.status(500).json({ error: error.message });
    res.json(data);
});

// 3. Xử lý Đăng Ký
app.post('/auth/register', async (req, res) => {
    const { first_name, last_name, email, password } = req.body;

    try {
        // Mã hóa mật khẩu
        const hashedPassword = await bcrypt.hash(password, 10);
        
        // Tạo avatar ngẫu nhiên
        const avatar = `https://ui-avatars.com/api/?name=${first_name}+${last_name}&background=random`;

        const { error } = await supabase
            .from('users')
            .insert([{ 
                first_name, 
                last_name, 
                email, 
                password: hashedPassword,
                avatar 
            }]);

        if (error) {
            console.error(error);
            return res.send(`Lỗi đăng ký: ${error.message} <br> <a href="/register.html">Thử lại</a>`);
        }
        
        res.redirect('/login.html?message=registered');
    } catch (err) {
        res.status(500).send("Lỗi server: " + err.message);
    }
});

// 4. Xử lý Đăng Nhập
app.post('/auth/login', (req, res, next) => {
    passport.authenticate('local', (err, user, info) => {
        if (err) return next(err);
        
        // Nếu đăng nhập thất bại
        if (!user) {
            return res.redirect('/login.html?error=' + encodeURIComponent(info.message));
        }

        // Xử lý logic "Remember Me"
        if (req.body.remember_me) {
            // 7 ngày (mili giây)
            req.session.cookie.maxAge = 7 * 24 * 60 * 60 * 1000; 
        } else {
            // Hết hạn khi đóng trình duyệt
            req.session.cookie.expires = false; 
        }

        req.logIn(user, (err) => {
            if (err) return next(err);
            return res.redirect('/');
        });
    })(req, res, next);
});

// 5. Xử lý Đăng Xuất
app.get('/auth/logout', (req, res, next) => {
    req.logout((err) => {
        if (err) return next(err);
        res.redirect('/login.html');
    });
});

// --- KHỞI ĐỘNG SERVER ---
const server = app.listen(PORT, () => {
    console.log(`-----------------------------------------------`);
    console.log(`Server đang chạy tại: http://localhost:${PORT}`);
    console.log(`-----------------------------------------------`);
});

// Bắt lỗi nếu cổng bị chiếm dụng (Fix lỗi crash của bạn)
server.on('error', (e) => {
    if (e.code === 'EADDRINUSE') {
        console.log(`LỖI: Cổng ${PORT} đang được sử dụng!`);
        console.log(`-> Hãy thử tắt server cũ hoặc đổi 'const PORT = 3000' thành 3001.`);
    } else {
        console.log('Lỗi server:', e);
    }
});