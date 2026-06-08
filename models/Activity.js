const mongoose = require("mongoose");

// Et schema beskriver, hvordan et dokument ser ud: felter og deres typer.
const activitySchema = new mongoose.Schema(
    {
        // Hvert felt har en type, der bestemmer, hvilken slags data det må indeholde.
        title: String,
        description: String,
        date: String,
        time: String,
        image: String,
    },
    {
        // timestamps tilføjer automatisk createdAt og updatedAt.
        timestamps: true,
    }
);

// Laver modellen ud fra schemaet og eksporterer den, så handleren kan bruge den.
module.exports = mongoose.model("Activity", activitySchema);
