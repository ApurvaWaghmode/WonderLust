const express = require("express");
const router = express.Router();

const wrapAsync = require("../utils/wrapAsync.js");

const { validateListing } = require("../middleware/validateListing.js");
const { isLoggedIn } = require("../middleware/isLoggedin.js");
const { isOwner } = require("../middleware/isOwner.js");

const listingController = require("../controllers/listings.js");
const multer = require("multer");
//const upload = multer({dest : 'uploads/'});
const {storage} = require("../cloudConfig.js");
const upload = multer({storage});



router.route("/")
     // INDEX ROUTE
    .get(wrapAsync(listingController.index))
    // CREATE LISTING ROUTE
    .post(
    isLoggedIn(),
    upload.single("listing[image]"),
    validateListing,
    wrapAsync(listingController.addNewListing)
   
    )
//     router.post(
//     "/",
//     isLoggedIn(),
//     upload.single("listing[image]"),
//     (req, res) => {
//         console.log("BODY:", req.body);
//         console.log("FILE:", req.file);
//         res.send("Upload test completed!");
//     }
// );
   
   



// NEW ROUTE
router.get(
    "/new",
    isLoggedIn("You must be logged in to create a listing!"),
    listingController.renderNewForm
);
 
//searchListings
router.get(
    "/search",
     wrapAsync(listingController.searchListings));

router.route("/:id")

    //Get Specific listing
    .get(wrapAsync(listingController.showListings))

    //update listing
    .put(
    isLoggedIn("You must be logged in to update a listing!"),
    isOwner("You don't have permission to edit this listing!"),
    upload.single("listing[image]"),
    validateListing,
    wrapAsync(listingController.updateListing))

    //delete listing 
    .delete(
    isLoggedIn("You must be logged in to delete a listing!"),
    isOwner("You don't have permission to delete this listing!"),
    wrapAsync(listingController.distroyListing)
);






// EDIT ROUTE
router.get(
    "/:id/edit",
    isLoggedIn("You must be logged in to edit a listing!"),
    isOwner("You don't have permission to edit this listing!"),
    wrapAsync(listingController.editListing)
);




module.exports = router;