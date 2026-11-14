const express = require("express");
const router = express.Router();

const serviceController = 
    require("../controllers/serviceController");

const {
    requireAuth
} = require("../middleware/auth");

const {
    requireRole
} = require("../middleware/role");

router.get(
    "/services", 
    serviceController.getServices
);

router.post(
    "/book-service",
    requireAuth, 
    requireRole("customer"),
    serviceController.bookService
);

module.exports = router;