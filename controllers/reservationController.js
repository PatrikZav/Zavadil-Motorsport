const Reservation = require("../models/Reservation");

exports.createReservation = async (req, res) => {
    const { applicantName, email, dateFrom, dateTo, message } = req.body;
    await Reservation.create({
        car: req.params.carId,
        applicantName,
        email,
        dateFrom,
        dateTo,
        message
    });
    res.redirect("/cars");
};

exports.getAllReservations = async (req, res) => {
    const reservations = await Reservation.find()
        .populate("car")
        .sort({ createdAt: -1 });
    // odfiltrujeme rezervace kde auto už neexistuje
    const validReservations = reservations.filter(r => r.car !== null);
    res.render("reservations/index", { reservations: validReservations });
};

exports.approveReservation = async (req, res) => {
    await Reservation.findByIdAndUpdate(req.params.id, { status: "approved" });
    res.redirect("/reservations");
};

exports.rejectReservation = async (req, res) => {
    await Reservation.findByIdAndUpdate(req.params.id, { status: "rejected" });
    res.redirect("/reservations");
};