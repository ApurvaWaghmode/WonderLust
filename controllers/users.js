const passport = require("passport");
const User = require("../models/user.js");

module.exports.createNewUser = async(req,res)=>{
    try{
        let {username , password , email} = req.body;
    
    const newUser = new User({email, username});
    const registerdUser = await User.register(newUser, password);
    
    req.login(registerdUser,(err)=>{
        if(err) return next(err);
        req.flash("success","Welcome to Wonderlust!");
        res.redirect("/listings");}
        );
    }
     catch(err){
        req.flash("error", err.message);
        res.redirect("/signup");
        
    }
}

module.exports.loginUser = async (req, res) => {

        req.flash("success","Welcome to Wonderlust!");
        let redirectUrl = res.locals.redirectUrl || "/listings"
        res.redirect(redirectUrl);

    }
    module.exports.logOutUser = (req,res,next)=>{
    req.logout((err)=>{
        if(err){
           return next(err);
        }
        req.flash("success","You are looged out!");
        res.redirect("/listings");
    })
}