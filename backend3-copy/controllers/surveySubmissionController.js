

const { Employee, EmployeeSurvey, Survey, SurveyQuestion, Group, SurveyResponse } = require('../models');
const generateInsight = require('../utils/openai');

exports.getEmployeeSurvey = async (req, res) => {
  const { token } = req.params;

  const employee = await Employee.findOne({
    where: { surveyToken: token },
    include: [Group],
  });

  if (!employee) return res.status(404).json({ error: 'Invalid link/token' });
  if (employee.surveyStatus === 'complete')
    return res.status(400).json({ error: 'Survey already completed' });

  const survey = await Survey.findByPk(employee.Group.surveyId, {
    include: [SurveyQuestion],
  });

  res.json({ employee, survey });
};


exports.submitSurvey = async (req, res) => {
  const { token } = req.params;
  const { responses } = req.body;

  if (!Array.isArray(responses)) {
    return res.status(400).json({ error: 'Responses must be an array of { questionId, answer }' });
  }

  try {
    const employee = await Employee.findOne({
      where: { surveyToken: token },
      include: [Group],
    });

    if (!employee) {
      return res.status(404).json({ error: 'Invalid link/token' });
    }

    if (employee.surveyStatus === 'complete') {
      return res.status(400).json({ error: 'Survey already completed' });
    }

    const survey = await Survey.findByPk(employee.Group.surveyId, {
      include: [SurveyQuestion],
    });

    if (!survey) {
      return res.status(404).json({ error: 'Survey not found' });
    }

    const storedResponses = [];

    for (const response of responses) {
      const { questionId, answer } = response;

      const question = survey.SurveyQuestions.find(q => q.id === questionId);
      if (!question) continue;

      const created = await SurveyResponse.create({
        EmployeeId: employee.id, // ✅ Correct field
        SurveyQuestionId: question.id, // ✅ Correct field
        scaleAnswer: question.type === 'scale' ? answer : null,
        textAnswer: question.type !== 'scale' ? answer : null,
      });

      storedResponses.push(created);
    }

    const readableAnswers = storedResponses.map(r =>
      r.scaleAnswer !== null
        ? `Q${r.SurveyQuestionId}: ${r.scaleAnswer}`
        : `Q${r.SurveyQuestionId}: ${r.textAnswer}`
    );

    let aiInsights = '';
    try {
      aiInsights = await generateInsight(readableAnswers);
    } catch (err) {
      console.error('AI Insight Generation Error:', err);
      aiInsights = 'AI insights could not be generated.';
    }

    await EmployeeSurvey.upsert({
      employeeId: employee.id,
      aiInsights,
    });

    await employee.update({ surveyStatus: 'complete' });

    res.status(200).json({
      message: 'Survey submitted successfully',
      aiInsights,
    });

  } catch (error) {
    console.error('Survey Submission Error:', error);
    res.status(500).json({ error: 'Something went wrong during survey submission.' });
  }
};
