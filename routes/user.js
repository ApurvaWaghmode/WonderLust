const express = require("express");
const router = express.Router({mergeParams : true});
const passport = require("passport");
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
const {saveRedirectUrl} = require("../middleware/isLoggedin.js");
const userController = require("../controllers/users.js");
router.get("/signup",(req,res)=>{
    res.render("users/signup.ejs");
});

router.post("/signup", wrapAsync(userController.createNewUser));


router.route("/login")
       .get( (req,res)=>{
          res.render("users/login.ejs");  
        })
       .post(
          saveRedirectUrl,
          passport.authenticate("local", {
          failureRedirect: "/login",
          failureFlash: true
          }),
          wrapAsync(userController.loginUser)
          );
  
router.get("/logout",userController.logOutUser);

   


module.exports = router;