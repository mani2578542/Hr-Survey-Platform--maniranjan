const { Employee, Group, Survey } = require('../models');
const sendMail = require('../utils/sendMail');

exports.sendSurveyLink = async (req, res) => {
  const { employeeId } = req.params;
  const employee = await Employee.findByPk(employeeId, { include: [Group] });
  if (!employee) return res.status(404).json({ error: 'Employee not found' });
  const surveyLink = `${process.env.FRONTEND_URL}/survey/${employee.surveyToken}`;
  await sendMail(
    employee.email,
    'Your Employee Survey',
    `<p>Hello ${employee.name},</p><p>Please complete your survey: <a href="${surveyLink}">Start Survey</a></p>`
  );
  res.json({ message: 'Survey link sent.' });
};