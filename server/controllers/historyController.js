const db = require('../config/database');

// Get all generations history for logged-in user
exports.getUserHistory = (req, res) => {
  const userId = req.user.id;

  const sql = `SELECT id, type, title, prompt, result_output, model, tokens_used, created_at FROM generations WHERE user_id = ? ORDER BY created_at DESC LIMIT 50`;
  
  db.all(sql, [userId], (err, rows) => {
    if (err) {
      return res.status(500).json({ success: false, error: 'Failed to fetch history.' });
    }
    return res.json({
      success: true,
      history: rows.map(r => ({
        id: r.id,
        type: r.type,
        title: r.title,
        prompt: r.prompt,
        resultOutput: r.result_output,
        model: r.model,
        tokens: r.tokens_used,
        date: r.created_at
      }))
    });
  });
};
