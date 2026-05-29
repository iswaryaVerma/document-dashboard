const express = require("express");
const router = express.Router();
const {
  getNotifications,
  getUnreadCount,
  markRead,
  markAllRead,
  deleteNotification,
} = require("../controllers/notificationController");

router.get("/", getNotifications);
router.get("/unread-count", getUnreadCount);
router.put("/:id/read", markRead);
router.put("/read-all", markAllRead);
router.delete("/:id", deleteNotification);

module.exports = router;
