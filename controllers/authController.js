const patientModel=require("../models/patient-model");
const doctorModel=require("../models/doctor-model");
const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");
const{generateToken}=require("../utils/generateToken");

module.exports.registerPatient=async function(req,res){
    try{
        let{fullname,email,age,contact,password}=req.body;
        let patient=await patientModel.findOne({email: email});
        if(patient) return res.status(401).send("You already hava an account");

        bcrypt.genSalt(10,function(err,salt){
            bcrypt.hash(password, salt, async function(err,hash){
                if(err) return res.send(err.message);
                else{
                    let createdPatient=await patientModel.create({
                        fullname,
                        email,
                        age,
                        contact,
                        password: hash,
                    });
                    let token=generateToken(createdPatient);
                    res.cookie("token", token, {
                        httpOnly: true,
                        maxAge: 7 * 24 * 60 * 60 * 1000
                    });

                    res.send("patient account created successfully");

                }
            });
        });
        
    }catch(err){
        res.status(500).send(err.message);
    }
};

module.exports.loginPatient=async function(req,res){
    let{email, password}=req.body;
    let patient=await patientModel.findOne({email: email});
    if(!patient) return res.send("email or password incorrect");
    bcrypt.compare(password, patient.password, function(err, result){
        if(err) return res.status(500).send(err.message);
        if(result){
            let token=generateToken(patient);
            res.cookie("token", token, {
                httpOnly: true,
                maxAge: 7 * 24 * 60 * 60 * 1000
            });
            res.redirect("/patient/dashboard");
        }else{
            return res.send("email or password incorrect");
        }
    });
};

module.exports.logout = function(req, res){
    res.clearCookie("token");
    res.send("Logged out successfully");
};

module.exports.registerDoctor = async function(req,res){

    try{

        let {
            fullname,
            email,
            contact,
            password,
            specialization,
            fees,
            location
        } = req.body;

        let doctor =
        await doctorModel.findOne({email});

        if(doctor){
            return res
            .status(401)
            .send("You already have an account");
        }

        bcrypt.genSalt(10,function(err,salt){

            bcrypt.hash(
                password,
                salt,
                async function(err,hash){

                    if(err){
                        return res.send(err.message);
                    }

                    let createdDoctor =
                    await doctorModel.create({

                        fullname,
                        email,
                        contact,

                        specialization,
                        fees,
                        location,

                        password: hash
                    });

                    let token =
                    generateToken(createdDoctor);

                    res.cookie("token",token,{
                        httpOnly:true,
                        maxAge:
                        7*24*60*60*1000
                    });

                    res.send(
                        "Doctor account created successfully"
                    );
            });

        });

    }
    catch(err){
        res.status(500).send(err.message);
    } 

};

module.exports.loginDoctor=async function(req,res){
    let{email, password}=req.body;
    let doctor=await doctorModel.findOne({email: email});
    if(!doctor) return res.send("email or password incorrect");
    bcrypt.compare(password, doctor.password, function(err, result){
        if(err) return res.status(500).send(err.message);
        if(result){
            let token=generateToken(doctor);
            res.cookie("token", token, {
                httpOnly: true,
                maxAge: 7 * 24 * 60 * 60 * 1000
            });
            res.redirect("/doctor/dashboard");
        }else{
            return res.send("email or password incorrect");
        }
    });
};
