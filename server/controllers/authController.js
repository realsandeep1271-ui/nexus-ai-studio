const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/database');

const JWT_SECRET = process.env.JWT_SECRET || 'nexus_ai_super_secret_jwt_key_2026_prod';

// Register User
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, error: 'Name, email, and password are required.' });
    }

    // Check if user already exists
    db.get(`SELECT id FROM users WHERE email = ?`, [email.toLowerCase()], async (err, existingUser) => {
      if (err) {
        return res.status(500).json({ success: false, error: 'Database error.' });
      }
      if (existingUser) {
        return res.status(400).json({ success: false, error: 'An account with this email already exists.' });
      }

      // Hash password
      const salt = await bcrypt.genSalt(10);
      const passwordHash = await bcrypt.hash(password, salt);

      // Insert new user with 10,000 free starting credits
      const sql = `INSERT INTO users (name, email, password_hash, plan, credits_remaining) VALUES (?, ?, ?, 'pro', 10000)`;
      db.run(sql, [name, email.toLowerCase(), passwordHash], function (err) {
        if (err) {
          return res.status(500).json({ success: false, error: 'Failed to create user account.' });
        }

        const userId = this.lastID;
        const token = jwt.sign({ id: userId, email: email.toLowerCase() }, JWT_SECRET, { expiresIn: '7d' });

        return res.status(201).json({
          success: true,
          message: 'Account registered successfully!',
          token,
          user: {
            id: userId,
            name,
            email: email.toLowerCase(),
            plan: 'pro',
            credits: 10000
          }
        });
      });
    });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

// Login User
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, error: 'Email and password are required.' });
    }

    db.get(`SELECT * FROM users WHERE email = ?`, [email.toLowerCase()], async (err, user) => {
      if (err) {
        return res.status(500).json({ success: false, error: 'Database query failed.' });
      }
      if (!user) {
        return res.status(401).json({ success: false, error: 'Invalid email or password.' });
      }

      const isMatch = await bcrypt.compare(password, user.password_hash);
      if (!isMatch) {
        return res.status(401).json({ success: false, error: 'Invalid email or password.' });
      }

      const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });

      return res.json({
        success: true,
        message: 'Login successful!',
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          plan: user.plan,
          credits: user.credits_remaining
        }
      });
    });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

// Get Current User Profile & Live Credits
exports.getMe = (req, res) => {
  const userId = req.user.id;
  db.get(`SELECT id, name, email, plan, credits_remaining, created_at FROM users WHERE id = ?`, [userId], (err, user) => {
    if (err || !user) {
      return res.status(404).json({ success: false, error: 'User profile not found.' });
    }
    return res.json({
      success: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        plan: user.plan,
        credits: user.credits_remaining,
        createdAt: user.created_at
      }
    });
  });
};
