const mongoose = require("mongoose");
const Review = require("./review.js");

// Creating Schema
const listingSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },
    image: {
       url: {
          type: String,
          default: "https://plus.unsplash.com/premium_photo-1764428718143-3b920e753b43?w=600&auto=format&fit=crop&q=60"
      },
      filename: {
          type: String
      }
    },

    price: Number,

    location: String,

    country: String,

    Reviews: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Review"
        },
    ],

      owner: {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User"
    },

    geometry: {
    type: {
        type: String,
        enum: ["Point"],
        required: true
    },
    coordinates: {
        type: [Number],
        required: true
    }
}
});

// Creating Model
const Listing = mongoose.model("Listing", listingSchema);


//mogoose middleware for deleteing review from data base if we delete listing itsel then reviews must hve to be deleted
listingSchema.post("findOneAndDelete", async(listing)=>{
    if(listing){
         await Review.deleteMany({_id : {$in : listing.Reviews}})
}
    });
   

module.exports = Listing;




// //sample testing adding sample data

// const listing1 = new listing({
//     title : "My New Villa" ,
//     description : "by the cosatl",
//     price : 1500,
//     location : "Goa",
//     country : "India"
// })

// listing1.save().then((res)=>{
//     console.log(res);
// })
