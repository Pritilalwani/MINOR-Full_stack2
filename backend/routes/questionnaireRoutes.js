const express = require('express');
const router = express.Router();
const { submitResponse, checkUserExists } = require('../controllers/questionnaireController');

router.post('/questionnaire', submitResponse);

router.post('/checkUserExists', checkUserExists);

module.exports = router;
