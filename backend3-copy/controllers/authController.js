const { HR } = require('../models');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.signup = async (req, res) => {
  const { name, email, password } = req.body;
  const hash = await bcrypt.hash(password, 10);
  try {
    const hr = await HR.create({ name, email, password: hash });
    res.status(201).json({ message: 'Signup successful' });
  } catch {
    res.status(400).json({ error: 'Email already in use' });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  const hr = await HR.findOne({ where: { email } });
  if (!hr) return res.status(400).json({ error: 'Invalid credentials' });
  const match = await bcrypt.compare(password, hr.password);
  if (!match) return res.status(400).json({ error: 'Invalid credentials' });
  const token = jwt.sign({ id: hr.id }, process.env.JWT_SECRET, { expiresIn: '7d' });
  res.json({ token });
};