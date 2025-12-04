export const getHome = (req, res) => {
  res.render('empty', { title: 'Home' });
};

export const getCalculator = (req, res) => {
  res.render('simpleCalculator', { title: 'Calculator' });
};

export const getSignup = (req, res) => {
  res.render('signup', { title: 'Sign Up' });
};
