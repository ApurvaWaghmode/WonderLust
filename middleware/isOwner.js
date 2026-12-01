const Listing = require("../models/listing.js");

module.exports.isOwner = (message = "You don't have permission!") => {

    return async (req, res, next) => {

        let { id } = req.params;

        let foundListing = await Listing.findById(id);

        if (!foundListing) {
            req.flash("error", "Listing not found!");
            return res.redirect("/listings");
        }

        if (!foundListing.owner.equals(req.user._id)) {
            req.flash("error", message);
            return res.redirect(`/listings/${id}`);
        }

        next();
    };
};