const mongoose = require("mongoose");
const Listing = require("../models/listing.js");
const Review = require("../models/review.js");

async function connectReviews() {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/wonderlust");

        console.log("Database connected!");

        const listings = await Listing.find().sort({ _id: 1 });
        const reviews = await Review.find().sort({ createdAt: 1, _id: 1 });

        if (!listings.length || !reviews.length) {
            console.log("No listings or reviews found!");
            return;
        }

        let connected = 0;
        let alreadyConnected = 0;

        for (let i = 0; i < reviews.length; i++) {

            const review = reviews[i];

            // Distribute reviews across listings
            const targetListing = listings[i % listings.length];

            // Check whether this review is already connected
            const alreadyExists = await Listing.exists({
                _id: targetListing._id,
                Reviews: review._id
            });

            if (alreadyExists) {
                alreadyConnected++;
                continue;
            }

            targetListing.Reviews.push(review._id);

            await targetListing.save();

            connected++;

            console.log(
                `Connected review ${review._id} -> ${targetListing.title}`
            );
        }

        console.log("--------------------------------");
        console.log("Total listings:", listings.length);
        console.log("Total reviews:", reviews.length);
        console.log("New connections:", connected);
        console.log("Already connected:", alreadyConnected);
        console.log("All reviews processed!");

    } catch (error) {
        console.log(error);
    } finally {
        await mongoose.connection.close();
    }
}

connectReviews();