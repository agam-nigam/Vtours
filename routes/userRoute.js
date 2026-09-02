const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync");
const passport = require("passport");
const { saveRedirectUrl, trimLoginInput } = require("../middleware.js");
const userController = require("../controllers/users.js");

router.route("/signup")
    // sign up route
    .get(
        userController.renderSignUpForm
    )
    .post(
        wrapAsync(userController.signup)
    );


// login route
router.route("/login")
    .get(
        userController.renderLoginForm
    )
    .post( 
        saveRedirectUrl, 
        trimLoginInput,
        passport.authenticate("local", { 
            failureRedirect: "/users/login", 
            failureFlash: true, 
        }),
        userController.login
    );

router.get("/logout", 
    userController.logout
);

module.exports = router;