const Registration = require('../models/registration.model');

const conferenceController = {
    // 1. Hiển thị trang chủ
    showHome: (req, res) => {
        res.render('home'); // Render file 'home.hbs'
    },

    // 2. Hiển thị form đăng ký
    showRegisterForm: (req, res) => {
        res.render('register'); // Render file 'register.hbs'
    },

    // 3. Xử lý dữ liệu từ form (POST)
    processRegistration: async (req, res) => {
        try {
            const formData = {
                name: req.body.name,
                email: req.body.email,
                phone: req.body.phone,
                attend: req.body.attend
            };

            // Gọi Model để lưu dữ liệu
            await Registration.add(formData);
            
            // Render trang 'thankyou.hbs' và truyền biến 'name' vào 
            res.render('thankyou', { name: formData.name });

        } catch (error) {
            res.status(500).send('Lỗi khi lưu dữ liệu');
        }
    },

    // 4. Hiển thị danh sách đã đăng ký
    showAttendees: async (req, res) => {
        try {
            // Gọi Model để lấy tất cả dữ liệu
            const allAttendees = await Registration.getAll();

            // Render trang 'attendees.hbs' và truyền mảng dữ liệu vào
            res.render('attendees', { attendees: allAttendees });
        } catch (error) {
            res.status(500).send('Lỗi khi lấy dữ liệu');
        }
    }
};

module.exports = conferenceController;