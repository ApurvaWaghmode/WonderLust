const Listing = require("../models/listing.js");
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken = process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken:mapToken });

// INDEX
module.exports.index = async (req, res) => {
    const allData = await Listing.find().populate("owner");

    res.render("listings", { allData });
};

// RENDER NEW FORM
module.exports.renderNewForm = (req, res) => {
    res.render("new");
};

// SHOW
module.exports.showListings = async (req, res) => {
    const { id } = req.params;

    const data = await Listing.findById(id)
        .populate("owner")
        .populate({
            path: "Reviews",
            populate: {
                path: "author"
            }
        });

    if (!data) {
        req.flash("error", "Listing does not exist!");
        return res.redirect("/listings");
    }

    res.render("show", { data });
};

// CREATE
module.exports.addNewListing = async (req, res) => {
   let response = await geocodingClient.forwardGeocode({
  query: req.body.listing.location,
  limit: 1
   })
  .send()


    let url = req.file.path;
    let filename = req.file.filename;
    
    const newListing = new Listing(req.body.listing);

    newListing.owner = req.user._id;

    newListing.image = {url,filename};

    newListing.geometry = response.body.features[0].geometry

    let savedListing = await newListing.save();

    console.log(savedListing);

    console.log(url , "..",filename);

    req.flash("success", "New Listing Created!");

    res.redirect("/listings");
};

//serach listing 
// Search listings
module.exports.searchListings = async (req, res) => {
    const { destination } = req.query;

    const searchDestination = (destination || "").trim().toLowerCase();

    if (!searchDestination) {
        return res.redirect("/listings");
    }

    const allData = await Listing.find();

    const filteredListings = allData.filter((listing) => {
        return listing.location &&
            listing.location.toLowerCase().includes(searchDestination);
    });

    if (filteredListings.length === 0) {
        req.flash("error", "No Listing Found for this destination!");
        return res.redirect("/listings");
    }

    res.render("listings", { allData: filteredListings });
};

// EDIT
module.exports.editListing = async (req, res) => {
    const { id } = req.params;

    const data = await Listing.findById(id);

    if (!data) {
        req.flash("error", "Listing not found!");
        return res.redirect("/listings");
    }
    let originalImageUrl = data.image.url;
    originalImageUrl.replace("/upload", "//upload/h_300,w_250");

    res.render("edit", { data });
};


// UPDATE
module.exports.updateListing = async (req, res) => {
    const { id } = req.params;

    let listing = await Listing.findByIdAndUpdate(
        id,
        { ...req.body.listing },
        { runValidators: true, returnDocument: "after" }
    );

    if (req.file) {
        listing.image = {
            url: req.file.path,
            filename: req.file.filename
        };

        await listing.save();
    }

    req.flash("success", "Listing updated successfully!");
    res.redirect(`/listings/${id}`);
};


// DELETE
module.exports.distroyListing = async (req, res) => {
    const { id } = req.params;

    await Listing.findByIdAndDelete(id);

    req.flash("success", "Listing deleted successfully!");

    res.redirect("/listings");
};