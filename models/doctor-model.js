const mongoose = require("mongoose");

const doctorSchema = mongoose.Schema({
    fullname: String,

    email: {
        type: String,
        unique: true,
    },

    contact: String,

    password: String,

    specialization: String,

    fees: Number,

    location: String,
});

module.exports = mongoose.model("doctor", doctorSchema);