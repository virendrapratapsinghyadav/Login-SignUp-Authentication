const router = require('express').Router();
const {signUp, login} = require('../controllers/AuthController.js')
const {signupValidation, loginValidation} = require('../middlewares/AuthValidation.js');

router.post('/login', loginValidation, login);
router.post('/signUp', signupValidation, signUp);

module.exports = router;