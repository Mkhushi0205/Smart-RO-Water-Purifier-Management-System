const express = require("express");

const router = express.Router();

const technicianJobController = 
    require("../controllers/technicianJobController");

const {
    requireAuth
} = require("../middleware/auth");

const {
    requireRole
} = require("../middleware/role");

router.get(
    "/technician/jobs",
    requireAuth,
    requireRole("technician"),
    technicianJobController.getTechnicianJobs
);

router.post(
    "/technician/jobs/:id/status",
    requireAuth,
    requireRole("technician"),
    technicianJobController.updateJobStatus
);

module.exports = router;