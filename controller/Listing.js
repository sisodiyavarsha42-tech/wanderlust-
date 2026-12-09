
const Listing=require("../models/list.js");

module.exports.index=async (req, res) => {
    const allListing = await Listing.find({});
    res.render("listings/index.ejs", { allListing });
};

module.exports.rendernew=(req, res) => {
    
    res.render("listings/new.ejs");
}
module.exports.showpage=(async (req, res) => {
    const { id } = req.params;

    const foundListing = await Listing.findById(id).populate({path:"reviews",
        populate:{
            path:"auther",
        },
    }).populate("owner");
    ;

    if (!foundListing) {
           req.flash("error", "Listing you requested for does not exist!");
         return res.redirect("/listings");
    }
console.log(foundListing);
    res.render("listings/show.ejs", {
        listing: foundListing
    });
});

module.exports.deletepage=async (req, res) => {
    const { id } = req.params;

    const deletedListing = await Listing.findByIdAndDelete(id);
req.flash("success", "New Listing deleted successfully!");

    if (!deletedListing) {
        throw new ExpressError(404, "Listing not found!");
    }

    res.redirect("/listings");
};

module.exports.editpage=(async (req, res) => {
    const { id } = req.params;

    const foundListing = await Listing.findById(id);

    if (!foundListing) {
        throw new ExpressError(404, "Listing not found!");
    }

    res.render("listings/edit.ejs", {
        listing: foundListing
    })
});
    module.exports.createpage = (async (req, res) => {

    let url = req.file.path;
    let filename = req.file.filename;

    let newListing = new Listing(req.body.listing);

    newListing.image = {
        url: url,
        filename: filename
    };

    newListing.owner = req.user._id;

    await newListing.save();

    req.flash("success", "New Listing Created!");

    res.redirect("/listings");
});

module.exports.upadatepage=async (req, res) => {
    const { id } = req.params;

    const updatedListing = await Listing.findByIdAndUpdate(
        id,
        { ...req.body.listing }
    );
        if( typeof req.file!=="undefined"){  
    let url = req.file.path;
    let filename = req.file.filename;
   updatedListing.image={url,filename}
await updatedListing.save();
        }
    req.flash("success", "Listing updated successfully!");
    res.redirect(`/listings/${id}`);
};
    