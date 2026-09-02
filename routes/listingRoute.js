const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const listingController = require("../controllers/listings.js");
const multer  = require('multer');
const {storage} = require("../cloudConfig.js")
const upload = multer({ storage });


// Index/Show Route
router.route("/")
    .get(wrapAsync(listingController.index))
    .post(
        isLoggedIn,
        upload.single('listing[image][url]'),
        validateListing,
        wrapAsync(listingController.createListing)
    );

// Create Route
router.get("/new",
    isLoggedIn,
    listingController.renderListingForm
);

router.route("/:id")
    // Details Route
    .get(wrapAsync(listingController.showListing))
    // update request
    .put(
        isLoggedIn,
        isOwner,
        upload.single('listing[image][url]'),
        validateListing,
        wrapAsync(listingController.updateListing)
    )
    // delete route
    .delete(
        isLoggedIn,
        isOwner,
        wrapAsync(listingController.destroyListing)
    );

// edit
router.get("/:id/edit",
    isLoggedIn,
    isOwner,
    wrapAsync(listingController.editListingForm)
);

module.exports = router;