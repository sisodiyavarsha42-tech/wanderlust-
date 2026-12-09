const express=require("express");
const app=express();
const session=require("express-session");
const flash=require("connect-flash");
const path = require("path");


app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(session({secret:"mysuperstring",
    resave:false,
    saveUninitialized:true,

}));
app.use(flash());
//

app.get("/register",(req,res)=>{
    let{name="anonymous"}=req.query;
    req.session.name=name;
    req.flash("successfull");
   res.redirect("/hello");
});
app.get("/hello",(req,res)=>{
    res.render("page.ejs" ,{name:req.session.name});
})
app.listen(3000,()=>{
    console.log("app is listening ");
});