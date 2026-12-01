
const Review = require("../models/review.js");



module.exports.isReviewOwner = (message = "You don't have permission!") => {

    return async (req, res, next) => {
        let { id , reviewId} = req.params;

        let foundreview = await Review.findById(reviewId);

        if (! foundreview) {
            req.flash("error", "review not found!");
            return res.redirect("/listings");
        }

        if (!foundreview.author.equals(req.user._id)) {
            req.flash("error", message);
            return res.redirect(`/listings/${id}`);
        }

        next();
    };
};