const express = require("express");
const router = express.Router();

const adminBookingController = require(
    "../controllers/admin-bookingController"
);

const { requireAuth } = require("../middleware/auth");
const { requireRole } = require("../middleware/role");

// display all bookings
router.get(
    "/admin/bookings",
    requireAuth,
    requireRole("admin"),
    adminBookingController.getAllBookings
);

// update booking status
router.post(
    "/admin/bookings/:id/status",
    requireAuth,
    requireRole("admin"),
    adminBookingController.updateBookingStatus
);

// assign technician
router.post(
    "/admin/bookings/:id/assign",
    requireAuth,
    requireRole("admin"),
    adminBookingController.assignTechnician
);

module.exports = router;