const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
    title: String,
    description: String,

    image: {
        filename: String,
        url: {
            type: String,
            default: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",

            set: (v) => 
                v === "" 
                ? "https://images.unsplash.com/photo-1600585154340-be6161a56a0c" 
                : v
        }
    },

    price: Number,
    location: String,
    country: String,
    reviews:[
        {
            type:Schema.Types.ObjectId,
            ref:"Review"
        }
    ],
    owner:{
        type:Schema.Types.ObjectId,
        ref:"user"
    } 
});

const Listing = mongoose.model("listing", listingSchema);

module.exports = Listing;