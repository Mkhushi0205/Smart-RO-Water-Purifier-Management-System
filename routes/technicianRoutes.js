const express = require("express");
const router = express.Router();

const technicianDashboardController = 
    require("../controllers/techniciandashboardController");

const { requireAuth } = require("../middleware/auth");
const { requireRole } = require("../middleware/role");


router.get("/technician-dashboard",
    requireAuth,
    requireRole("technician"),
    technicianDashboardController.getTechnicianDashboard
);

module.exports = router;