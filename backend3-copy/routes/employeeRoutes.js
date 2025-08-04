const router = require('express').Router();
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });
const { addEmployee, uploadEmployeesFromExcel } = require('../controllers/employeeController');
const auth = require('../middleware/auth');

router.post('/group/:groupId', auth, addEmployee);
router.post('/group/:groupId/upload', auth, upload.single('file'), uploadEmployeesFromExcel);

module.exports = router;