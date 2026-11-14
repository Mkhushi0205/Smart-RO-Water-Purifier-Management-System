const express = require("express");
const router = express.Router();

const adminController = require("../controllers/admin-dashboardController");

const { requireAuth } = require("../middleware/auth");
const { requireRole } = require("../middleware/role");

router.get(
    "/admin-dashboard",
    requireAuth, 
    requireRole("admin"),
    adminController.getAdminDashboard
);

module.exports = router;