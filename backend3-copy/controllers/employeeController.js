const { Employee } = require('../models');
const XLSX = require('xlsx');
const fs = require('fs');
const { v4: uuidv4 } = require('uuid');

exports.addEmployee = async (req, res) => {
  const { name, email } = req.body;
  const { groupId } = req.params;
  // Prevent duplicate email in group
  const existing = await Employee.findOne({ where: { email, groupId } });
  if (existing) return res.status(400).json({ error: 'Employee already exists' });
  const employee = await Employee.create({ name, email, groupId, surveyToken: uuidv4() });
  res.json(employee);
};

exports.uploadEmployeesFromExcel = async (req, res) => {
  const { groupId } = req.params;
  if (!groupId) return res.status(400).json({ error: 'Missing groupId' });
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

  try {
    const workbook = XLSX.readFile(req.file.path);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const data = XLSX.utils.sheet_to_json(sheet);
    console.log("Excel Data:", data); // DEBUG

    const createdEmployees = [];
    for (const row of data) {
      if (!row.name || !row.email) continue;
      const [employee, created] = await Employee.findOrCreate({
        where: { email: row.email, groupId },
        defaults: { name: row.name, surveyToken: uuidv4(), groupId }
      });
      createdEmployees.push(employee);
    }
    console.log("Created Employees:", createdEmployees); // DEBUG

    res.json({ employees: createdEmployees });
  } catch (err) {
    res.status(500).json({ error: 'Failed to process file' });
  } finally {
    if (req.file && req.file.path && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
  }
};