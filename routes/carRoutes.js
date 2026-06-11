const express = require("express");
const router = express.Router();
const path = require("path");
const multer = require("multer");
const carController = require("../controllers/carController");
const requireLogin = require("../middlewares/authMiddleware");
const requireAdmin = require("../middlewares/adminMiddleware");

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "public/uploads/");
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage });

router.get("/", carController.getAllCars);
router.get("/create", requireAdmin, carController.showCreateForm);
router.post("/", requireAdmin, upload.fields([
    { name: "image", maxCount: 1 },
    { name: "model3d", maxCount: 1 }
]), carController.createCar);

router.get("/:id/edit", requireAdmin, carController.showEditForm);

router.put("/:id", requireAdmin, upload.fields([
    { name: "image", maxCount: 1 },
    { name: "model3d", maxCount: 1 }
]), carController.updateCar);

router.delete("/:id", requireAdmin, carController.deleteCar);
router.post("/:id/delete-image", requireAdmin, carController.deleteImage);
router.post("/:id/delete-model3d", requireAdmin, carController.deleteModel3d);
router.get("/:id", carController.getCarDetail);

module.exports = router;