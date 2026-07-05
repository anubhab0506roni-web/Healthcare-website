require("dotenv").config();
const express=require("express");
const app=express();
const cookieParser=require("cookie-parser");
const path=require("path");
const expressSession=require("express-session");
const flash=require("connect-flash");
const patientsRouter=require("./routes/patientsRouter");
const doctorsRouter=require("./routes/doctorsRouter");
const indexRouter=require("./routes/index");


const db=require("./config/mongoose-connection");
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(cookieParser());
app.use(
    expressSession({
        resave: false,
        saveUninitialized: false,
        secret: process.env.EXPRESS_SESSION_SECRET,
    })
);
app.use(flash());
app.use(express.static(path.join(__dirname,"public")));
app.set("view engine","ejs");

app.use("/", indexRouter);
app.use("/patient", patientsRouter);
app.use("/doctor", doctorsRouter);

app.listen(3000);