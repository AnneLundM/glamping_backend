// Mongoose gør det nemmere at arbejde med MongoDB fra Node.js.
const mongoose = require("mongoose")

async function connectDatabase() {
    try {
        // Opretter forbindelsen til databasen via adressen i MONGODB_URI.
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Forbundet til MongoDB!")
    } catch (error) {
        // try/catch fanger fejl, så programmet ikke crasher, hvis forbindelsen fejler.
        console.error("Kunne ikke oprette forbindelse til MongoDB..", error.message)
    }
}

// Eksporterer funktionen, så server.js kan kalde den.
module.exports = connectDatabase
