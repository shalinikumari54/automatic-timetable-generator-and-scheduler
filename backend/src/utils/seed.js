const bcrypt = require('bcrypt');
const Faculty = require('../models/Faculty');

async function seedInitialAdmin() {
  const email = process.env.ADMIN_INITIAL_EMAIL || process.env.ADMIN_INIT_EMAIL;
  const password = process.env.ADMIN_INITIAL_PASSWORD || process.env.ADMIN_INIT_PW;
  const teacherId = process.env.ADMIN_INITIAL_TEACHER_ID || 'ADMIN';
  if (!email || !password) return; // skip if not configured

  const existing = await Faculty.findOne({ email });
  if (existing) return;

  const saltRounds = 12;
  const passwordHash = await bcrypt.hash(password, saltRounds);
  await Faculty.create({
    name: 'Admin',
    email,
    teacherId,
    passwordHash,
    role: 'admin',
    initialPasswordSet: false,
    createdByAdmin: true,
  });
}

module.exports = { seedInitialAdmin };


