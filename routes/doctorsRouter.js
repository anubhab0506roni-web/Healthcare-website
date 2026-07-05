const express=require('express');
const router=express.Router();
const isLoggedIn=require("../middlewares/isLoggedIn");
const appointmentModel = require("../models/appointment-model");
const isDoctorLoggedIn = require("../middlewares/isDoctorLoggedIn");

const {registerDoctor, loginDoctor, logout}=require("../controllers/authController");

router.get("/",function(req,res){
    res.send("hey it's working");
});

router.post("/register",registerDoctor);
router.post("/login",loginDoctor);
router.get("/profile", isDoctorLoggedIn, (req, res) => {
    res.send(req.user);
});
router.get("/logout",logout);
router.get(
    "/dashboard",
    isDoctorLoggedIn,
    async function(req,res){

        const appointments =
        await appointmentModel.find({

            doctor:req.user._id

        });

        res.render(
            "doctor-dashboard",
            {
                doctor:req.user,
                appointments
            }
        );

});
module.exports=router;