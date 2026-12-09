
const express = require("express");
const router = express.Router();

const Listing = require("../models/list.js");
const asyncwrap = require("../utils/wrapasync.js");
const { ListingSchema } = require("../schema.js");
const ExpressError = require("../utils/ExpressError.js");
const{isloggedin,isowner}=require("../middileware.js");
const listingcontroller=require("../controller/Listing.js");

const multer = require("multer");
const { storage } = require("../cloudconfig.js");

const upload = multer({ storage });
// LISTING VALIDATION MIDDLEWARE
const validatelisting = (req, res, next) => {
    let { error } = ListingSchema.validate(req.body);

    if (error) {
        let errmsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400, errmsg);
    } else {
        next();
    }
};

// INDEX ROUTE
router.get("/", asyncwrap(listingcontroller.index));



// NEW ROUTE
router.get("/new", isloggedin,listingcontroller.rendernew);

// CREATE ROUTE
router.post(
    "/",
    isloggedin,
    upload.single("listing[image]"),
    validatelisting,
    asyncwrap(listingcontroller.createpage)
);
// EDIT ROUTE
router.get("/:id/edit",isloggedin,isowner, asyncwrap(listingcontroller.editpage));

// UPDATE ROUTE
router.put("/:id", isloggedin, isowner,upload.single("listing[image]"),validatelisting, asyncwrap(listingcontroller.upadatepage));
// DELETE ROUTE
router.delete("/:id",isloggedin,isowner, asyncwrap(listingcontroller.deletepage));

// SHOW ROUTE
router.get("/:id", isloggedin,asyncwrap(listingcontroller.showpage));

module.exports = router;
