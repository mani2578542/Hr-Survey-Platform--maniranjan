const router = require('express').Router();
const { getSurveys } = require('../controllers/surveyController');

router.get('/', getSurveys);

module.exports = router;