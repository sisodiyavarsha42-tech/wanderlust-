const Listing = require("../models/list.js");
const Review = require("../models/review.js");

module.exports.createriview=async (req, res) => {
        let listing = await Listing.findById(req.params.id);

        if (!listing) {
            throw new ExpressError(404, "Listing not found!");
        }

        let newReview = new Review(req.body.review);
          newReview.auther=req.user._id;
          console.log(newReview);
        listing.reviews.push(newReview);

        await newReview.save();
        await listing.save();

        res.redirect(`/listings/${listing._id}`);
    };

    module.exports.destroyreview=async(req, res) => {
            let { id, reviewId } = req.params;
    
            let listing = await Listing.findById(id);
    
            if (!listing) {
                throw new ExpressError(404, "Listing not found!");
            }
    
            await Listing.findByIdAndUpdate(id, {
                $pull: { reviews: reviewId }
            });
    
            await Review.findByIdAndDelete(reviewId);
    
            res.redirect(`/listings/${id}`);
        };