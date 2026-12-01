const Review = require("../models/review.js"); 
const listing = require("../models/listing.js");
module.exports.createReview = async (req,res)=>{
 
     let Listing = await listing.findById(req.params.id);
 
     let newReview = new Review(req.body.review);
     newReview.author = req.user._id;
    
     await newReview.save();
 
     Listing.Reviews.push(newReview._id);
 
     await Listing.save();
    req.flash("success","New Review Created!");
     res.redirect(`/listings/${req.params.id}`);
 };

 module.exports.distroyReview = async(req,res) =>{
    let { id , reviewId} = req.params;
    
    await listing.findByIdAndUpdate(id, { $pull : { Reviews : reviewId}} )
    await Review.findByIdAndDelete(reviewId);
    req.flash("success"," Review Deleted");
    res.redirect(`/listings/${id}`);
};