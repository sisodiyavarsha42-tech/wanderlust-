
const express = require("express");
const router = express.Router({ mergeParams: true });

const asyncwrap = require("../utils/wrapasync.js");
const ExpressError = require("../utils/ExpressError.js");
const { reviewSchema } = require("../schema.js");
const{isloggedin,isowner}=require("../middileware.js");

const Review = require("../models/review.js");
const Listing = require("../models/list.js");
const reviewcontroller=require("../controller/review.js");

// REVIEW VALIDATION MIDDLEWARE
const validateReview = (req, res, next) => {
    let { error } = reviewSchema.validate(req.body);

    if (error) {
        let errmsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400, errmsg);
    }

    next();
};

// CREATE REVIEW ROUTE
router.post(
    "/",isloggedin,
    validateReview,
    asyncwrap(reviewcontroller.createriview));
        


// DELETE REVIEW ROUTE
router.delete(
    "/:reviewId",
    asyncwrap(reviewcontroller.destroyreview));

        

module.exports = router;
