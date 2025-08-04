// const express = require('express');
// const router = express.Router();
// const authenticate = require('../middleware/auth');
// const { createGroup, getAllSurveys } = require('../controllers/groupController');
// const { Group } = require('../models'); // Import at the top

// // Get all surveys for selection in group creation
// router.get('/surveys', authenticate, getAllSurveys);

// // Create group with selected survey
// router.post('/', authenticate, createGroup);

// // GET /groups - fetch all groups
// router.get('/', authenticate, async (req, res) => {
//   try {
//     const groups = await Group.findAll();
//     res.json(groups);
//   } catch (err) {
//     res.status(500).json({ error: 'Failed to fetch groups' });
//   }
// });

// module.exports = router;

// const express = require('express');
// const router = express.Router();
// const authenticate = require('../middleware/auth');
// const {
//   createGroup,
//   getAllSurveys,
//   getAllGroups,
//   getGroupDetails,
//   getEmployeeInsight,
//   getGroupInsight
// } = require('../controllers/groupController');

// // Get all surveys for selection in group creation
// router.get('/surveys', authenticate, getAllSurveys);

// // Create group with selected survey and employees
// router.post('/', authenticate, createGroup);

// // GET /groups - fetch all groups (basic list)
// router.get('/', authenticate, getAllGroups);

// // Get group details (with employees and their status)
// router.get('/:id', authenticate, getGroupDetails);

// // Get individual employee insight for this group
// router.get('/:groupId/insight/:employeeId', authenticate, getEmployeeInsight);

// // Get group insight (aggregated, only if all complete)
// router.get('/:groupId/insights', authenticate, getGroupInsight);

// module.exports = router;


const express = require('express');
const db = require('../models');
const crypto = require('crypto');
const { sendSurveyEmail } = require('../utils/sendMail');
const { generateInsight } = require('../utils/openai');
const auth = require('../middleware/auth');
const router = express.Router();

// Create group, add employees, send survey
router.post('/', auth, async (req, res) => {
  const { name, surveyId, employees } = req.body;
  if (!name || !surveyId || !Array.isArray(employees) || employees.length === 0)
    return res.status(400).json({ error: 'Invalid input' });

  const group = await db.Group.create({ name, HRId: req.hr.id, SurveyId: surveyId });
  for (const emp of employees) {
    let employee = await db.Employee.findOne({ where: { email: emp.email } });
    if (!employee) employee = await db.Employee.create(emp);

    // Generate a secure token for this employee's survey
    const surveyToken = crypto.randomBytes(24).toString('hex');
    await db.EmployeeGroup.create({
      EmployeeId: employee.id,
      GroupId: group.id,
      surveyToken,
      status: 'pending'
    });
    // Send survey email
    await sendSurveyEmail(employee, group, surveyToken);
  }
  res.json({ message: 'Group and employees created, surveys sent.' });
});

// Get group detail, employees, responses, insights
router.get('/:id', auth, async (req, res) => {
  const group = await db.Group.findOne({
    where: { id: req.params.id, HRId: req.hr.id },
    include: [
      { model: db.Employee, through: { attributes: ['status', 'surveyToken'] } },
      { model: db.Survey, include: [{ model: db.SurveyQuestion, as: 'questions' }] },
      { model: db.GroupInsight }
    ]
  });
  if (!group) return res.status(404).json({ error: 'Group not found' });

  // For each employee, check if they have insight
  const employeeInsights = {};
  for (const emp of group.Employees) {
    const ei = await db.EmployeeInsight.findOne({ where: { EmployeeId: emp.id } });
    employeeInsights[emp.id] = ei ? ei.insight : null;
  }
  res.json({ group, employeeInsights });
});

// Get all surveys
router.get('/surveys/all', auth, async (req, res) => {
  const surveys = await db.Survey.findAll({
    include: [{ model: db.SurveyQuestion, as: 'questions' }]
  });
  res.json(surveys);
});

module.exports = router;