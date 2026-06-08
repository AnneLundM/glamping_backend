const mongoose = require("mongoose");

// Schema for en anmeldelse med felterne fra reviews.json.
const reviewSchema = new mongoose.Schema(
    {
        name: String,
        age: Number,
        image: String,
        review: String,
        stay: String,
    },
    {
        timestamps: true,
    }
);

// Laver modellen og eksporterer den, så handleren kan bruge den.
module.exports = mongoose.model("Review", reviewSchema);
