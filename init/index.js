const mongoose = require("mongoose");
const initData = require("./data.js");
const Listings = require("../models/listings");

// database connection
const MONGO_URL = "mongodb://127.0.0.1:27017/vtours"

main().then(() => {
    console.log("Connected to db");
}).catch(err => {
    console.log("Error occured: ", err);
})

async function main() {
    await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
    await Listings.deleteMany({});
    initData.data = initData.data.map((obj) => ({
        ...obj,
        owner: "6a57d5ce1204500eed36ea84",
    }));
    await Listings.insertMany(initData.data);

    console.log("Listings updated!");
}

initDB();