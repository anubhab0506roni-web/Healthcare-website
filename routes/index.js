const express=require('express');
const router=express.Router();
const isLoggedIn=require("../middlewares/isLoggedIn");
router.get("/", function(req,res){
    let error=req.flash("error");
    res.render("index",{error});

});

router.get("/doctor-page", function(req,res){
    res.render("doctor");
});

module.exports=router;