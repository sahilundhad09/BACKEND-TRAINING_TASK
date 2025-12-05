const {
  startCleanupSoftDeletedUsersJob,
} = require("./hard-delete-soft-deleted-user");

function startAllJobs() {
  // Start all cron jobs here
  startCleanupSoftDeletedUsersJob();
}

module.exports = { startAllJobs };
