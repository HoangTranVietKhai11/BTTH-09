exports.getHomePage = (req, res) => {
    res.render('index', {
        title: 'Trang Chủ' 
    });
};

exports.getDashboard = (req, res) => {

    res.render('dashboard', {
        user: req.user 
    });
};