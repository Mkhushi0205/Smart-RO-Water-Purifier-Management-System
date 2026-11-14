const express = require("express");
const router = express.Router();

const roMachineController = 
    require("../controllers/roMachineController");

const {
    requireAuth
} = require("../middleware/auth");

const { requireRole } = 
    require("../middleware/role");

router.get(
    "/my-machines", 
    requireAuth,
    requireRole("customer"), 
    roMachineController.getMyMachines
);

router.post(
    "/my-machines/add", 
    requireAuth,
    requireRole("customer"), 
    roMachineController.addMachine
);

router.post(
    "/my-machines/:id/update", 
    requireAuth,
    requireRole("customer"), 
    roMachineController.updateMachine
);

router.post(
    "/my-machines/:id/delete", 
    requireAuth,
    requireRole("customer"), 
    roMachineController.deleteMachine
);

module.exports = router;