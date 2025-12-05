const cron = require("node-cron");
const { models } = require("../data-access");
const { User } = models;
const { Op } = require("sequelize");

function startCleanupSoftDeletedUsersJob() {
  //cron job executes at 2:00 AM every day
  cron.schedule("0 2 * * *", async () => {
    console.log("CRON Running hard-delete-soft-deleted-users job...");

    try {
      //delete only users soft-deleted more than 30 days ago
      const now = new Date();
      const THIRTY_DAYS = 30 * 24 * 60 * 60 * 1000;
      const cutoff = new Date(now.getTime() - THIRTY_DAYS);

      const deletedCount = await User.destroy({
        where: {
          is_deleted: true,
          deleted_at: {
            [Op.lt]: cutoff,
          },
        },
      });

      console.log(`CRON Hard deleted ${deletedCount} users.`);
    } catch (err) {
      console.error("CRON Error in hard-delete-soft-deleted-users job:", err);
    }
  });
}

module.exports = { startCleanupSoftDeletedUsersJob };
