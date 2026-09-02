const Listing = require("../models/listings.js")
const Review = require("../models/reviews.js");
const ExpressError = require("../utils/ExpressErrors.js");


module.exports.createReview = async (req, res) => {
    const listing = await Listing.findById(req.params.id);
    if (!listing) {
        throw new ExpressError(404, "Listing not found");
    }
    
    const newReview = new Review(req.body.review);
    newReview.author = req.user._id;
    listing.reviews.push(newReview);

    await newReview.save();
    await listing.save();
    console.log("Review saved!");
    
    req.flash("success", "Review saved!");
    res.redirect(`/listings/${listing._id}`);
};

module.exports.destroyReview = async (req, res) => {
    let { id, reviewId } = req.params;

    await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
    let data = await Review.findByIdAndDelete(reviewId);

    console.log("deleted sucessfully!");
    console.log(data);
    req.flash("success", "Review Deleted!");
    res.redirect(`/listings/${id}`)
};