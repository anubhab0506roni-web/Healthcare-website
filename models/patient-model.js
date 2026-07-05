const mongoose=require('mongoose');

const patientSchema=mongoose.Schema({
    fullname: String,
    email: String,
    age:{
        type: Number
    },
    contact: Number,
    password: String,
});

module.exports=mongoose.model("patient",patientSchema);