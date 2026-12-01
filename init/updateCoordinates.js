
const path = require("path");
require("dotenv").config({
  path: path.resolve(__dirname, "../.env")
});

console.log("Token loaded:", !!process.env.MAP_TOKEN);

const mongoose = require("mongoose");
const Listing = require("../models/listing.js");

async function updateCoordinates() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/wonderlust");
    console.log("Database connected");

    // Find listings that don't have coordinates
    const listings = await Listing.find({
      $or: [
        { geometry: { $exists: false } },
        { "geometry.coordinates": { $exists: false } },
        { "geometry.coordinates": { $size: 0 } }
      ]
    });

    console.log(`Found ${listings.length} listings to update`);

    for (const listing of listings) {
      const address = `${listing.location}, ${listing.country}`;

      const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(address)}.json?access_token=${process.env.MAP_TOKEN}&limit=1`;

      const response = await fetch(url);
      const result = await response.json();

      if (result.features && result.features.length > 0) {
        const coordinates = result.features[0].center;

        listing.geometry = {
          type: "Point",
          coordinates: coordinates
        };

        await listing.save();

        console.log(`Updated: ${listing.title}`, coordinates);
      } else {
        console.log(`Coordinates not found: ${listing.title}`);
      }
    }

    console.log("Coordinate update completed!");
  } catch (err) {
    console.log(err);
  } finally {
    await mongoose.connection.close();
  }
}

updateCoordinates();