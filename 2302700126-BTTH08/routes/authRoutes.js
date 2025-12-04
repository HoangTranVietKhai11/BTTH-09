const express = require('express');
const router = express.Router();
const passport = require('passport');
const authController = require('../controllers/authController');

const { forwardAuthenticated } = require('../middlewares/authMiddleware');
router.get('/login', forwardAuthenticated, (req, res) => {
    res.render('auth/login');
});

router.post('/login', (req, res, next) => {
    passport.authenticate('local', {
        successRedirect: '/dashboard', 
        failureRedirect: '/auth/login', 
        failureFlash: true 
    })(req, res, next);
});
router.get('/register', forwardAuthenticated, (req, res) => {
    res.render('auth/register');
});
router.post('/register', authController.registerUser);
router.get('/logout', authController.logoutUser);
module.exports = router;