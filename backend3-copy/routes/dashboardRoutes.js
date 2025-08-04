const router = require('express').Router();
const auth = require('../middleware/auth');
const { sendSurveyLink } = require('../controllers/sendSurveyLinkController');

router.post('/send-survey-link/:employeeId', auth, sendSurveyLink);

module.exports = router;