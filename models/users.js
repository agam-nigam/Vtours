const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const passportLocalMongoose = require("passport-local-mongoose");


const userSchema = new Schema({
    email: {
        type: String,
        required: true,
        trim: true,
    },
});

const pluginFunction = passportLocalMongoose.default || passportLocalMongoose;
userSchema.plugin(pluginFunction);

module.exports = mongoose.model("User", userSchema);