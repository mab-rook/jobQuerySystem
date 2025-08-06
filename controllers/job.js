const emailQueue = require('../queues/email');
const reportQueue = require('../queues/report');

// Email job
exports.createEmailJob = async (req, res) => {
  const { to, subject, message } = req.body;

  if (!to || !subject || !message) {
    return res.status(400).json({ error: 'required fields are missing' });
  }

  const job = await emailQueue.add('sendEmail', { to, subject, message });
  res.status(202).json({
    message: 'Email job added to queue',
    jobId: job.id
  });
};

// Report job
exports.createReportJob = async (req, res) => {
  const { Id } = req.body;

  if (!Id) {
    return res.status(400).json({ error: 'Id' });
  }

  const job = await reportQueue.add('generateReport', { Id });
  res.status(202).json({
    message: 'Report job added to queue',
    jobId: job.id
  });
};


// Schedule an email job
exports.scheduleEmailJob = async (req, res) => {
  const { to, subject, message, delay } = req.body;

  if (!to || !subject || !message || !delay) {
    return res.status(400).json({ error: 'credentials are missing' });
  }

  const job = await emailQueue.add(
    'scheduledEmail',
    { to, subject, message },
    {
      delay: parseInt(delay), 
      attempts: 3,
      backoff: {
        type: 'exponential',
        delay: 2000
      }
    }
  );

  res.status(202).json({
    message: `Scheduled email job added to queue to run in ${delay}ms`,
    jobId: job.id
  });
};


