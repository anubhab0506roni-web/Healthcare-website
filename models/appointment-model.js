const mongoose = require("mongoose");

const appointmentSchema = mongoose.Schema({

    patient:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"patient"
    },

    doctor:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"doctor"
    },

    patientName:String,

    patientEmail:String,

    patientAge: Number,

    patientContact: String,

    doctorName:String,

    specialization:String,

    doctorLocation:String,

    doctorFees:Number,

    date:String,

    time:String,

    status:{
        type:String,
        default:"Pending"
    }

},{
    timestamps:true
});

module.exports = mongoose.model("appointment",appointmentSchema);