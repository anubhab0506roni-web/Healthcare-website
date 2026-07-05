const doctorModel = require("../models/doctor-model");
const jwt = require("jsonwebtoken");

module.exports = async function(req, res, next) {


    if (!req.cookies.token) {
        req.flash("error", "You need to login first");
        return res.redirect("/");
    }

    try {

        let decoded = jwt.verify(
            req.cookies.token,
            process.env.JWT_KEY
        );

        let doctor = await doctorModel
            .findOne({ email: decoded.email })
            .select("-password");

        if (!doctor) {
            req.flash("error", "Doctor not found");
            return res.redirect("/");
        }

        req.user = doctor;

        next();

    } catch (err) {

        req.flash("error", "Something went wrong");

        return res.redirect("/");
    }


};
