const fs = require("fs");
const path = require("path");

const Car = require("../models/Car");

exports.getAllCars = async (req, res) => {
    const cars = await Car.find().sort({ createdAt: -1 });
    res.render("cars/index", { cars });
};

exports.getCarDetail = async (req, res) => {
    const car = await Car.findById(req.params.id);
    res.render("cars/show", { car });
};

exports.showCreateForm = (req, res) => {
    res.render("cars/create");
};

exports.createCar = async (req, res) => {
    const { brand, model, year, pricePerDay, description } = req.body;
    let image = "";
    let model3d = "";
    if (req.files) {
        if (req.files.image) image = req.files.image[0].filename;
        if (req.files.model3d) model3d = req.files.model3d[0].filename;
    }
    await Car.create({ brand, model, year, pricePerDay, description, image, model3d });
    res.redirect("/cars");
};

exports.showEditForm = async (req, res) => {
    const car = await Car.findById(req.params.id);
    res.render("cars/edit", { car });
};

exports.updateCar = async (req, res) => {
    const { brand, model, year, pricePerDay, description } = req.body;
    const updateData = { brand, model, year, pricePerDay, description };
    const car = await Car.findById(req.params.id);
    if (req.files) {
        if (req.files.image) {
            if (car.image) {
                const oldImg = path.join(__dirname, "../public/uploads/", car.image);
                if (fs.existsSync(oldImg)) fs.unlinkSync(oldImg);
            }
            updateData.image = req.files.image[0].filename;
        }
        if (req.files.model3d) {
            if (car.model3d) {
                const oldModel = path.join(__dirname, "../public/uploads/", car.model3d);
                if (fs.existsSync(oldModel)) fs.unlinkSync(oldModel);
            }
            updateData.model3d = req.files.model3d[0].filename;
        }
    }
    await Car.findByIdAndUpdate(req.params.id, updateData);
    res.redirect(`/cars/${req.params.id}`);
};

exports.deleteCar = async (req, res) => {
    const car = await Car.findById(req.params.id);
    if (car.image) {
        const imgPath = path.join(__dirname, "../public/uploads/", car.image);
        if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
    }
    if (car.model3d) {
        const modelPath = path.join(__dirname, "../public/uploads/", car.model3d);
        if (fs.existsSync(modelPath)) fs.unlinkSync(modelPath);
    }
    await Car.findByIdAndDelete(req.params.id);
    res.redirect("/cars");
};

exports.deleteImage = async (req, res) => {
    const car = await Car.findById(req.params.id);
    if (car.image) {
        const filePath = path.join(__dirname, "../public/uploads/" + car.image);
        console.log("Mažu soubor:", filePath);
        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
        } else {
            console.log("Soubor nenalezen:", filePath);
        }
    }
    await Car.findByIdAndUpdate(req.params.id, { image: "" });
    res.redirect(`/cars/${req.params.id}/edit`);
};

exports.deleteModel3d = async (req, res) => {
    const car = await Car.findById(req.params.id);
    if (car.model3d) {
        const filePath = path.join(__dirname, "../public/uploads/" + car.model3d);
        if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }
    await Car.findByIdAndUpdate(req.params.id, { model3d: "" });
    res.redirect(`/cars/${req.params.id}/edit`);
};