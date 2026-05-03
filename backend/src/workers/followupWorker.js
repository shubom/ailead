const { Queue, Worker } = require('bullmq');
const logger = require('../utils/logger');
const Followup = require('../models/Followup');

const connection = {
  host: process.env.REDIS_HOST || '127.0.0.1',
  port: process.env.REDIS_PORT || 6379,
};

// Create Queue
const followupQueue = new Queue('followup-queue', { connection });

// Function to add a job
const scheduleFollowupJob = async (followupId, delayInMs) => {
  try {
    await followupQueue.add('send-followup', { followupId }, { delay: delayInMs });
    logger.info(`Scheduled followup job for ID: ${followupId} with delay ${delayInMs}ms`);
  } catch (error) {
    logger.error(`Failed to schedule job in Redis: ${error.message}`);
    // Fallback logic could go here if Redis is down
  }
};

// Initialize Worker (Only in worker process or if monolithic)
const initFollowupWorker = () => {
  const worker = new Worker('followup-queue', async (job) => {
    const { followupId } = job.data;
    
    // 1. Fetch Followup
    const followup = await Followup.findById(followupId);
    if (!followup || followup.status !== 'pending') return;

    try {
      followup.status = 'processing';
      await followup.save();

      // 2. Simulate sending Email/WhatsApp via external API
      logger.info(`Sending ${followup.type} followup for Deal ${followup.dealId}...`);
      await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate network latency

      // 3. Mark as sent
      followup.status = 'sent';
      await followup.save();
      logger.info(`Followup ${followupId} sent successfully.`);

    } catch (error) {
      followup.status = 'failed';
      followup.errorMessage = error.message;
      followup.attempts += 1;
      await followup.save();
      throw error; // Let BullMQ handle retries
    }

  }, { connection });

  worker.on('failed', (job, err) => {
    logger.error(`Job ${job.id} failed with error ${err.message}`);
  });

  return worker;
};

module.exports = { followupQueue, scheduleFollowupJob, initFollowupWorker };
