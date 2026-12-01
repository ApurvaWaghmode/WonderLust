
const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../utils/wrapAsync.js");
const Review = require("../models/review.js"); 
const listing = require("../models/listing.js");
const {ValidateReview} = require("../middleware/validateReview.js");
const { isLoggedIn } = require("../middleware/isLoggedin.js");
const {isReviewOwner}  = require("../middleware/isReviewOwner.js");
const reviewController = require("../controllers/reviews.js");





 //review post route
 router.post("/",
     ValidateReview, 
     isLoggedIn("You must be loggoed in to add review"), 
     wrapAsync(reviewController.createReview));
 

//delete review route
router.delete("/:reviewId",
    isReviewOwner("You don't have permission to delete this review"),
    isLoggedIn("Must be loggedin to delete review"),
    wrapAsync(reviewController.distroyReview)
);

module.exports = router;