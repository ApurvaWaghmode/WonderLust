if(process.env.NODE_ENV != "production"){require('dotenv').config();} //we are not using this in produnction phase

const express = require("express");
const app = express();
const path = require("path");
const mongoose = require("mongoose");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const ExpressError = require("./utils/ExpressError.js");
const listingsRouter = require("./routes/listing.js");
const reviewsRouter = require("./routes/reviews.js");
const userRouter = require("./routes/user.js");
const cookieParser = require('cookie-parser');
const session = require('express-session');
const MongoStore = require("connect-mongo").default;
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");





app.set("views", path.join(__dirname,"views"));
app.set("view engine", "ejs");

//middleswares
app.use(express.json());
app.use(express.urlencoded({extended : true}));
app.use(express.static(path.join(__dirname,"public")));
app.use(methodOverride("_method"));
app.use(cookieParser("secretCode"));

//for styling layout
app.engine("ejs",ejsMate);


main().then((res)=>{console.log("Connected database")})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect(process.env.ATLASTDB_URL);

  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}


const store = MongoStore.create({
    mongoUrl: process.env.ATLASTDB_URL,
    crypto: {
        secret: process.env.SECRET,
    },
    touchAfter: 24 * 3600,
});
store.on("error",()=>{
    console.log("ERROR is MONGO SESSION STRORE", err);
})
const sessionOptions = {
    store,
    secret :  process.env.SECRET,
    resave : false,
    saveUninitialized : true,
    cookie :{
        expires : Date.now() + 7 * 24 * 60 * 60 * 1000,
        maxAge :  7 * 24 * 60 * 60 * 1000, // 7days in milisecond from loggedin date
        httpOnly : true,
    },
};


app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
// use static serialize and deserialize of model for passport session support
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req,res,next)=>{
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error")
    res.locals.currentUser = req.user;
    next();
});



app.use("/listings",listingsRouter);
app.use("/listings/:id/reviews",reviewsRouter);
app.use("/",userRouter);



//for all routes which exist express will send res if not then 404
app.use((req,res,next)=>{
    next(new ExpressError(404, "Page Not Found!"));
});

app.use((err, req, res, next) => {
    let {statusCode=500 , message="Something Went Wrong"} = err;
    res.status(statusCode).render("error",{err});
    // res.status(statusCode).send(message);
});

app.listen(3000, ()=>{
    console.log("app is listening on port http://localhost:3000");
});



