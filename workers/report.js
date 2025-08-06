const { Worker } = require('bullmq');
const connection = require('../config/redis');

async function generateReport(data) {
  console.log(`Generating report for: ${data.Id}`);
  await new Promise(res => setTimeout(res, 3000));
  console.log(' Report generated successfully.');
}

const reportWorker = new Worker('reportQueue', async (job) => {
    console.log(`Processing report job ${job.id}`);
    await generateReport(job.data);
  },{ connection }
);

reportWorker.on('completed', (job) => {
  console.log(`Job ${job.id} completed`);
});

reportWorker.on('failed', (job, err) => {
  console.error(`Job ${job.id} failed:`, err.message);
});
