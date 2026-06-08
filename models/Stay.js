const mongoose = require("mongoose");

// Schema for et stay (et glampingophold) med felterne fra stays.json.
const staySchema = new mongoose.Schema(
    {
        title: String,
        teaser: String,
        description: String,
        numberOfPersons: String,
        discountInPercent: Number,
        price: Number,
        includes: [String],
        image: String,
    },
    {
        timestamps: true,
    }
);

// Laver modellen og eksporterer den, så handleren kan bruge den.
module.exports = mongoose.model("Stay", staySchema);
