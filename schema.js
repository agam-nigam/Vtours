const Joi = require("joi");

module.exports.listingSchema = Joi.object({
    listing: Joi.object({
        title: Joi.string().required(),
        description: Joi.string().required(),
        address: Joi.string().required(),
        city: Joi.string().required(),
        state: Joi.string().required(),
        country: Joi.string().required(),
        price: Joi.number().required().min(0),
        // Validate 'image' as an object containing filename and url
        image: Joi.object({
            filename: Joi.string().required(), // Or .allow("", null) if optional
            url: Joi.string().allow("", null)
        }).required() 
    }).required()
});


module.exports.reviewSchema = Joi.object ({
    review: Joi.object({
        rating: Joi.number().min(1).max(5),
        comment: Joi.string().required(),
    }).required(),
});