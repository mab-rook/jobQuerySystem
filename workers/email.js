const { Worker } = require('bullmq');
const connection = require('../config/redis');

// Mock function simulating email sending
async function sendEmail(data) {
  console.log(`📧 Sending email to: ${data.to}`);
  console.log(`Subject: ${data.subject}`);
  console.log(`Message: ${data.message}`);
  // Simulate delay
  await new Promise(res => setTimeout(res, 2000));
  console.log('Email sent successfully.');
}


const emailWorker = new Worker('emailQueue', async (job) => {
    console.log(`Processing ${job.name} id: ${job.id}`);
    if (job.name === 'sendEmail' || job.name === 'scheduledEmail') {
      await sendEmail(job.data);
    }
  },{ connection }
);


// const emailWorker = new Worker(
//   'emailQueue',
//   async (job) => {
//     console.log(`Processing email job ${job.id}`);
//     await sendEmail(job.data);
//   },
//   { connection }
// );

emailWorker.on('completed', (job) => {
  console.log(`job ${job.id} completed`);
});

emailWorker.on('failed', (job, err) => {
  console.error(`Job ${job.id} failed:`, err.message);
});

