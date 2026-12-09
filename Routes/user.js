const express = require("express");
const router = express.Router( );
const user=require("../models/user.js")
const asyncwrap=require("../utils/wrapasync.js");
const passport=require("passport");
const { saveRedirectUrl } = require("../middileware.js");
router.get("/signup",(req,res)=>{
    res.render("users/signup.ejs");
});

router.post("/signup",asyncwrap(async(req,res,next)=>{
    try{
    let{username,email,password}=req.body;
    const newuser=new user({username,email});
 const registereduser= await  user.register(newuser,password);
 console.log(registereduser);
 req.login(registereduser,(err)=>{
    if(err){
        return next(err);
    }
     req.flash("success","Welcome to wanderlust");
      res.redirect(res.locals.redirectUrl || "/listings");
 })

    } catch(err){
        req.flash("error",err.message);
        res.redirect("/signup");
    }
}));
router.get("/login",saveRedirectUrl, (req,res)=>{
    res.render("users/login.ejs");
})
router.post("/login",passport.authenticate("local",{
failureRedirect:"/login",
failureFlash:true,
}),
async(req,res)=>{
req.flash("success","welcome to wonderlust");

res.redirect(res.locals.redirectUrl || "/listings");
});
router.get("/logout",(req,res,next)=>{
    req.logOut((err)=>{
        if(err){
        return  next(err);
        }
        req.flash("success","you logged out ");
        res.redirect(res.locals.redirectUrl || "/listings");
    })
})
module.exports=router;