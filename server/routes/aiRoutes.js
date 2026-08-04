const express = require('express');
const router = express.Router();
const aiController = require('../controllers/aiController');
const authenticateToken = require('../middleware/authMiddleware');

router.post('/text', authenticateToken, aiController.generateText);
router.post('/image', authenticateToken, aiController.generateImage);
router.post('/code', authenticateToken, aiController.generateCode);

module.exports = router;
