
const Listing = require("./models/list.js");

module.exports.isloggedin=(req,res,next)=>{
    if(!req.isAuthenticated()){
      req.session.redirectUrl=req.originalUrl;
        req.flash("error","you should be logged-in to create new listing");
      return  res.redirect("/login");
    }
    next();
}
module.exports.saveRedirectUrl=(req,res,next)=>{
  if(req.session.redirectUrl){
    res.locals.redirectUrl=req.session.redirectUrl;
  }
  next();
}
module.exports.isowner=async(req,res,next)=>{
  const { id } = req.params;
  
      const updatedListing = await Listing.findById(id);
      if(!updatedListing.owner.equals(req.user._id)){
          req.flash("error","you don't have permission to edit");
             return res.redirect(`/listings/${id}`);
}

next();
};