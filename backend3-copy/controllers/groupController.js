// const { Group, Employee, Survey, SurveyQuestion } = require('../models');

// exports.createGroup = async (req, res) => {
//   // Step 1: Create group with name and selected survey
//   const { name, surveyId } = req.body;
//   const group = await Group.create({ name, surveyId, hrId: req.hr.id });
//   res.json(group);
// };

// exports.getGroups = async (req, res) => {
//   // Dashboard: Get all groups for HR
//   const groups = await Group.findAll({
//     where: { hrId: req.hr.id },
//     include: [
//       { model: Survey, include: [SurveyQuestion] },
//       { model: Employee }
//     ]
//   });
//   res.json(groups);
// };

// exports.getGroupDetail = async (req, res) => {
//   const group = await Group.findByPk(req.params.groupId, {
//     include: [
//       { model: Survey, include: [SurveyQuestion] },
//       { model: Employee }
//     ]
//   });
//   if (!group) return res.status(404).json({ error: 'Group not found' });
//   res.json(group);
// };


// const { Group, Employee, Survey, SurveyQuestion, EmployeeSurvey } = require('../models');

// exports.createGroup = async (req, res) => {
//   // Step 1: Create group with name and selected survey
//   const { name, surveyId } = req.body;
//   const group = await Group.create({ name, surveyId, hrId: req.hr.id });
//   res.json(group);
// };

// exports.getGroups = async (req, res) => {
//   // Dashboard: Get all groups for HR
//   const groups = await Group.findAll({
//     where: { hrId: req.hr.id },
//     include: [
//       { model: Survey, include: [SurveyQuestion] },
//       { model: Employee, include: [EmployeeSurvey] }
//     ]
//   });
//   res.json(groups);
// };

// exports.getGroupDetail = async (req, res) => {
//   const group = await Group.findByPk(req.params.groupId, {
//     include: [
//       { model: Survey, include: [SurveyQuestion] },
//       { model: Employee, include: [EmployeeSurvey] }
//     ]
//   });
//   if (!group) return res.status(404).json({ error: 'Group not found' });
//   res.json(group);
// };

const { Group, Employee, Survey, SurveyQuestion, EmployeeSurvey , GroupInsight} = require('../models');
const generateGroupInsight = require('../utils/openai');


exports.createGroup = async (req, res) => {
  try {
    const { name, surveyId } = req.body;
    const group = await Group.create({ name, surveyId, hrId: req.hr.id });
    res.json(group);
  } catch (error) {
    res.status(500).json({ error: 'Could not create group.' });
  }
};

exports.getGroups = async (req, res) => {
  const groups = await Group.findAll({
    where: { hrId: req.hr.id },
    include: [
      { model: Survey, include: [SurveyQuestion] },
      { model: Employee, include: [{ model: EmployeeSurvey, as: 'EmployeeSurvey' }] }
    ]
  });
  res.json(groups);
};

exports.getGroupDetail = async (req, res) => {
  const group = await Group.findByPk(req.params.groupId, {
    include: [
      { model: Survey, include: [SurveyQuestion] },
      { model: Employee, include: [{ model: EmployeeSurvey, as: 'EmployeeSurvey' }] }
    ]
  });
  if (!group) return res.status(404).json({ error: 'Group not found' });

    

  res.json(group);
};

// exports.finalgetGroupDetail = async (req, res) => {
//   const group = await Group.findByPk(req.params.groupId, {
//     include: [
//       { model: Survey, include: [SurveyQuestion] },
//       { model: Employee, include: [{ model: EmployeeSurvey, as: 'EmployeeSurvey' }] }
//     ]
//   });
//   if (!group) return res.status(404).json({ error: 'Group not found' });

//     group.Employees.forEach(emp => {
//       console.log(`${emp.name}: ${emp.EmployeeSurvey?.aiInsights || "No insight"}`);
//     });

//     const aiInsightLines = group.Employees.map(emp =>
//     `${emp.name}: ${emp.EmployeeSurvey?.aiInsights || "No insight"}`
//   );

//   // Call generateGroupInsight with all insights and await result
//   const groupInsight = await generateGroupInsight(aiInsightLines);

//   // Send groupInsight as the response to frontend
//   // res.json({
//   //   groupInsight
//   // });

//   res.json({
//   group: group.toJSON(),
//   groupInsight,
// });

 
// };




exports.getGroupInsight = async (req, res) => {
  const groupId = req.params.groupId;

  // 1. Fetch all employees and their AI insights
  const employees = await Employee.findAll({
    where: { groupId },
    include: [{ model: EmployeeSurvey, as: "EmployeeSurvey" }]
  });

  // 2. Ensure all employees have completed the survey
  const allComplete =
    employees.length > 0 &&
    employees.every((emp) => emp.surveyStatus === "complete");

  if (!allComplete) {
    return res.json({ showGroupInsight: false, groupInsight: null });
  }

  // 3. Build the current AI insight string snapshot
  const aiInsightLines = employees.map((emp) =>
    `${emp.name}: ${emp.EmployeeSurvey?.aiInsights || "No insight"}`
  );
  const currentInsightString = aiInsightLines.join("\n");

  // 4. Fetch existing group insight (if exists)
  let groupInsightRecord = await GroupInsight.findOne({ where: { groupId } });

  // 5. Determine if insight needs to be regenerated
  const shouldRegenerate =
    !groupInsightRecord ||
    groupInsightRecord.lastInsightText !== currentInsightString;

  let finalInsight;

  if (shouldRegenerate) {
    // 6. Generate new insight using AI
    const generatedInsight = await generateGroupInsight(aiInsightLines);

    if (groupInsightRecord) {
      // 7. Update existing record
      await groupInsightRecord.update({
        insight: generatedInsight,
        insightEmployeesCount: employees.length,
        lastInsightText: currentInsightString
      });
    } else {
      // 8. Create new record
      groupInsightRecord = await GroupInsight.create({
        groupId,
        insight: generatedInsight,
        insightEmployeesCount: employees.length,
        lastInsightText: currentInsightString
      });
    }

    finalInsight = generatedInsight;
  } else {
    // 9. Reuse old insight
    finalInsight = groupInsightRecord.insight;
  }

  // 10. Return insight
  return res.json({
    showGroupInsight: true,
    groupInsight: finalInsight
  });
};