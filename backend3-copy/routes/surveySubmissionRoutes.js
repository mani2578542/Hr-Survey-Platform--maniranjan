const router = require('express').Router();
const { getEmployeeSurvey, submitSurvey } = require('../controllers/surveySubmissionController');

router.get('/:token', getEmployeeSurvey); // For employee to fetch their survey
router.post('/:token', submitSurvey);     // For employee to submit their survey

module.exports = router;