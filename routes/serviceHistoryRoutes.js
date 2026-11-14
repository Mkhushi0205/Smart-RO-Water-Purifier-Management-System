const express = require("express");

const router = express.Router();

const serviceHistoryController = 
    require("../controllers/serviceHistoryController");

const {
    requireAuth
} = require("../middleware/auth");

const {
    requireRole
} = require("../middleware/role");

router.get(
    "/service-history",
    requireAuth,
    requireRole("customer"),
    serviceHistoryController.getServiceHistory
);


module.exports = router;