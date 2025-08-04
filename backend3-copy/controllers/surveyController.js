const { Survey, SurveyQuestion } = require('../models');

exports.getSurveys = async (req, res) => {
  const surveys = await Survey.findAll({ include: [SurveyQuestion] });
  res.json(surveys);
};