const mongoose = require("mongoose");

const initData = require("./data.js");

const listing = require("../models/listing.js"); // schema db


main().then((res)=>{console.log("Connected database")})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/wonderlust');

  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}
const initDB = async () => {

    await listing.deleteMany({});

    const listingsWithOwner = initData.data.map((obj) => ({
        ...obj,
        owner: "6b03d0f41a48fff9ae70c2f1"
    }));

    await listing.insertMany(listingsWithOwner);

    console.log("Data was initialized!");

};

//calling fun
initDB();