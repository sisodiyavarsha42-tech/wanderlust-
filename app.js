
const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

if(process.env.NODE_ENV!="production"){
require('dotenv').config()
}
const express = require("express");
const app = express();
const port = process.env.PORT || 8080;

const mongoose = require("mongoose");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const path = require("path");
const Listing = require("./models/list.js");
const listingRouter = require("./Routes/Listing.js");
const reviewRouter = require("./Routes/review.js");
const flash=require("connect-flash");
const ExpressError = require("./utils/ExpressError.js");
const userRouter=require("./Routes/user.js");
const session=require("express-session");
const MongoStore = require("connect-mongo").default;
const passport =require("passport");
const LocalStrategy=require("passport-local");
const user=require("./models/user.js");

// Database connection
//const mongo_url = "mongodb://127.0.0.1:27017/wanderlust";
const db_url=process.env.ATLAS_DBURL;
async function main() {
    await mongoose.connect(db_url);
    console.log("Connection successful");
}

// Configuration
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.engine("ejs", ejsMate);

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));



const store = MongoStore.create({
    mongoUrl: db_url,
    crypto: {
        secret: process.env.SECRET,
    },
    touchAfter: 24 * 3600,
});

store.on("error", (err) => {
    console.log("Error in session store:", err);
});

const sessionOption={
    store,
   secret:process.env.SECRET,
   resave:false,
   saveUninitialized:false,
   cookie:{
    expires:Date.now()+7*24*60*60*1000,
    maxAge:7*24*60*60*1000,
   }
};
app.use(session(sessionOption));
app.use(flash());
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(user.authenticate()));
passport.serializeUser(user.serializeUser());
passport.deserializeUser(user.deserializeUser());

//flash middleware
app.use((req,res,next)=>{
    res.locals.success=req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.curruser=req.user;
    next();
});


// Listings router
app.use("/listings", listingRouter);

// Reviews router
app.use("/listings/:id/reviews", reviewRouter);
//userrouter
app.use("/",userRouter);
// 404 route
app.use((req, res, next) => {
    next(new ExpressError(404, "Page not found"));
});

// Error handling middleware
app.use((err, req, res, next) => {
    const { status = 500, message = "Something went wrong!" } = err;

    res.status(status).render("error.ejs", { message });
});

// Server
main()
    .then(() => {
        app.listen(port, () => {
            console.log(`App is listening on port ${port}`);
        });
    })
    .catch((err) => {
        console.log("Database connection failed:", err);
    });
