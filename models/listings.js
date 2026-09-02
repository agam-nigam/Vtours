const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./reviews.js");

const listingSchema = new Schema({
    title:
    {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    description:
    {
        type: String,
        required: true,
        trim: true
    },
    image:
    {
        filename:
        {
            type: String,
            trim: true
        },
        url:
        {
            type: String,
            default: "https://a0.muscache.com/im/pictures/d6ce61b5-87e5-4f45-b54d-42f2f7ef9a55.jpg?im_w=960",
            set: (v) => {
                return (v === "") ? "https://a0.muscache.com/im/pictures/d6ce61b5-87e5-4f45-b54d-42f2f7ef9a55.jpg?im_w=960" : v
            },
            trim: true
        }
    },
    price:
    {
        type: Number,
        required: true,
    },
    address:
    {
        type: String,
        required: true,
        trim: true
    },
    city:
    {
        type: String,
        required: true,
        trim: true
    },
    state:
    {
        type: String,
        required: true,
        trim: true
    },
    country:
    {
        type: String,
        required: true,
        trim: true
    },
    reviews:
        [
            {
                type: Schema.Types.ObjectId,
                ref: "Review",
            }
        ],
    owner: {
        type: Schema.Types.ObjectId,
        ref: "User",
    },
    geometry: {
        type: {
            type: String,
            enum: ['Point'],
            required: true
        },
        coordinates: {
            type: [Number],
            required: true
        }
    },
});

listingSchema.post("findOneAndDelete", async (listing) => {
    if (listing) {
        await Review.deleteMany({ _id: { $in: listing.reviews } });
    }
});

const Listings = mongoose.model("Listings", listingSchema);
module.exports = Listings;