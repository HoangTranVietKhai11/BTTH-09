const express = require('express');
const router = express.Router();
const controller = require('../controllers/conference.controller');

// Định nghĩa các routes theo cấu trúc app.METHOD(PATH, HANDLER) [cite: 294]

// [GET] / -> Hiển thị trang chủ
router.get('/', controller.showHome);

// [GET] /register -> Hiển thị form đăng ký
router.get('/register', controller.showRegisterForm);

// [POST] /register -> Xử lý dữ liệu form
router.post('/register', controller.processRegistration);

// [GET] /attendees -> Hiển thị danh sách
router.get('/attendees', controller.showAttendees);

module.exports = router;