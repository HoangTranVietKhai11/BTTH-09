const bcrypt = require('bcrypt');
const supabase = require('../config/supabase');

exports.registerUser = async (req, res) => {
    const { fullname, email, password } = req.body;
    let errors = [];
    if (!fullname || !email || !password) {
        errors.push({ msg: 'Vui lòng nhập đủ thông tin' });
    }

    if (errors.length > 0) {
        return res.render('auth/register', { errors, fullname, email, password });
    }

    try {
        const { data: existingUser } = await supabase
            .from('users')
            .select('email')
            .eq('email', email)
            .single();

        if (existingUser) {
            errors.push({ msg: 'Email đã tồn tại' });
            return res.render('auth/register', { errors, fullname, email, password });
        }
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        const { error } = await supabase
            .from('users')
            .insert([
                { fullname: fullname, email: email, password: hashedPassword }
            ]);

        if (error) throw error;

        req.flash('success_msg', 'Đăng ký thành công!');
        res.redirect('/auth/login');

    } catch (err) {
        console.error(err);
        res.redirect('/auth/register');
    }
};
exports.logoutUser = (req, res, next) => {
    req.logout((err) => {
        if (err) { return next(err); }
        req.flash('success_msg', 'Bạn đã đăng xuất');
        res.redirect('/auth/login');
    });
};