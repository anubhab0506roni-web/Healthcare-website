const express=require('express');
const router=express.Router();
const doctorModel = require("../models/doctor-model");
const appointmentModel =require("../models/appointment-model");
const isLoggedIn=require("../middlewares/isLoggedIn");
const {registerPatient, loginPatient, logout}=require("../controllers/authController");
const { getHealthAdvice } =require("../services/groqService");
router.get("/",function(req,res){
    res.send("hey it's working");
});

router.post("/register",registerPatient);
router.post("/login",loginPatient);
router.get(
    "/profile",
    isLoggedIn,
    async function(req,res){

        const appointments =
        await appointmentModel.find({

            patient:req.user._id

        });

        res.render(
            "profile",
            {
                patient:req.user,
                appointments
            }
        );

});

router.get("/dashboard", isLoggedIn, function(req,res){
    res.render("dashboard");
});

router.post(
    "/health-advice",
    isLoggedIn,
    async function(req,res){

        try{

            

            // Temporary hardcoded specialization
            const advice = await getHealthAdvice(req.body);

            let specialization = "General Physician";

            const match = advice.match(
                /SPECIALIZATION:\s*(.*)/i
            );

            if(match){
                specialization = match[1].trim();
            }
            console.log(
                "AI Recommended:",
                specialization
            );
            res.render(
                "health-result",
                {
                    advice,
                    specialization
                }
            );
            

        }catch(err){

            console.log(err);

            res.render(
                "health-result",
                {
                    advice:
                    "<h3>AI Service Error</h3><p>Please try again later.</p>",
                    specialization: "Cardiologist"
                }
            );
        }
});

router.get("/logout",logout);
router.get("/doctors/:specialization", async function(req,res){

    let specialization =
    req.params.specialization;

    let doctors =
    await doctorModel.find({
        specialization:
        new RegExp(
            specialization,
            "i"
        )
    });

    res.render(
        "doctors-list",
        { doctors }
    );

});

router.get(
    "/book/:doctorId",
    isLoggedIn,
    async function(req,res){

        let doctor = await doctorModel.findById(
            req.params.doctorId
        );

        res.render(
            "book-appointment",
            {
                doctor: doctor,
                patient: req.user
            }
        );

});

router.post(
    "/book/:doctorId",
    isLoggedIn,
    async function(req,res){

        let doctor =
        await doctorModel.findById(
            req.params.doctorId
        );

        console.log(req.body);
        
        await appointmentModel.create({

            patient: req.user._id,

            doctor: doctor._id,

            patientName: req.user.fullname,

            patientEmail: req.user.email,

            patientAge: req.body.age,

            patientContact: req.user.contact,

            doctorName: doctor.fullname,

            specialization: doctor.specialization,

            doctorLocation: doctor.location,

            doctorFees: doctor.fees,

            date: req.body.date,

            time: req.body.time,

            status: "Pending"


        });

        res.send(
            "Appointment Booked Successfully"
        );

});

router.post(
    "/cancel/:appointmentId",
    isLoggedIn,
    async function(req,res){

        try{

            await appointmentModel.findOneAndDelete({

                _id:req.params.appointmentId,

                patient:req.user._id

            });

            res.redirect("/patient/profile");

        }
        catch(err){

            console.log(err);

            res.send("Unable to cancel appointment");

        }

});

module.exports=router;