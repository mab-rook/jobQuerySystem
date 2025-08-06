const express = require('express');
const router = express.Router();
const jobController = require('../controllers/job');


router.post('/email', jobController.createEmailJob);

router.post('/report', jobController.createReportJob);

router.post('/email/schedule', jobController.scheduleEmailJob);


module.exports = router;
