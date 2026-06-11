const express = require("express");
const router = express.Router();
const requireAdmin = require("../middlewares/adminMiddleware");
const reservationController = require("../controllers/reservationController");

router.post("/:carId", reservationController.createReservation);
router.get("/", requireAdmin, reservationController.getAllReservations);
router.post("/:id/approve", requireAdmin, reservationController.approveReservation);
router.post("/:id/reject", requireAdmin, reservationController.rejectReservation);

module.exports = router;