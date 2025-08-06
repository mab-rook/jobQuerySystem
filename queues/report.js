const { Queue } = require('bullmq');
const connection = require('../config/redis');

const reportQueue = new Queue('reportQueue', { connection });

module.exports = reportQueue;
