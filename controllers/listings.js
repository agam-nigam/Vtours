const Listing = require("../models/listings.js");
const ExpressError = require("../utils/ExpressErrors.js");

const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const MY_ACCESS_TOKEN = process.env.MAP_TOKEN
const geocodingClient = mbxGeocoding({ accessToken: MY_ACCESS_TOKEN });

module.exports.index = async (req, res) => {
    const allListings = await Listing.find({});
    res.render("./listings/home", { allListings });
};

module.exports.renderListingForm = (req, res) => {
    res.render("listings/newListing");
};

module.exports.createListing = async (req, res, next) => {
    // try {
    // if (!req.body.listing) {    // 404 - Bad Request - clients fault led to server error 
    //     throw new ExpressError(400, "Send valid data for listing."); 
    // }
    const queryAddress = `${req.body.listing.address}, ${req.body.listing.city}, ${req.body.listing.state}, ${req.body.listing.country}`;

    let response = await geocodingClient
        .forwardGeocode({
            query: queryAddress,
            limit: 1,
        })
        .send();

    const newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id;
    
    if (req.file) {
        newListing.image = { 
            url: req.file.path,
            filename: req.file.filename 
        };
    }
    
    if (response.body.features.length > 0) {
        newListing.geometry = response.body.features[0].geometry;
    } else {
        newListing.geometry = {
            type: 'Point',
            coordinates: [80.3319, 26.4499],
        };
    }
    
    await newListing.save();

    req.flash("success", "Listing Created!");
    res.redirect("/listings");
    // } catch (err) {
    // next(err);
    // }
};

module.exports.showListing = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id)
        .populate({
            path: "reviews",
            populate: {
                path: "author",
            },
        })
        .populate("owner");
    if (!listing) {
        req.flash("error", "Listing you searched for not exists");
        return res.redirect("/listings");
    }
    res.render("listings/details", { listing });
};

module.exports.editListingForm = async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id);

    if (!listing) {
        req.flash("error", "Listing you searched for not exists");
        return res.redirect("/listings");
    }

    let orignalUrl = listing.image.url;
    let orignalImageUrl = orignalUrl.replace("/upload", "/upload/w_300");       // for blue ->> ,e_blur:100

    res.render("listings/edit.ejs", { listing, orignalImageUrl });
};

module.exports.updateListing = async (req, res) => {
    const { id } = req.params;
    if (!req.body.listing) {
        throw new ExpressError(400, "Please send valid details.");
    }

    delete req.body.listing.image;
    let listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing });

    if (typeof req.file != "undefined") {
        let url = req.file.path;
        let filename = req.file.filename;
        listing.image = { url, filename };
        await listing.save();
    }

    req.flash("success", "Listing Updated!");
    res.redirect(`/listings/${id}`);
};

module.exports.destroyListing = async (req, res) => {
    const { id } = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    console.log("Deleted-");
    console.log(deletedListing);
    req.flash("success", "Listing Deleted!");
    res.redirect("/listings");
};