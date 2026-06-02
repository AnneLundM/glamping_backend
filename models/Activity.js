const mongoose = require("mongoose");

// FORKLAR: Hvad er et "schema", og hvad bruger vi det til?
const activitySchema = new mongoose.Schema(
    {
        // FORKLAR: Hvad betyder det, at hvert felt har en type (fx String)?
        title: String,
        description: String,
        date: String,
        time: String,
        image: String,
    },
    {
        // FORKLAR: Hvad gør "timestamps: true"?
        timestamps: true,
    }
);

// FORKLAR: Hvad laver mongoose.model(), og hvorfor eksporterer vi den?
module.exports = mongoose.model("Activity", activitySchema);
