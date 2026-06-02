// FORKLAR: Hvad er mongoose, og hvorfor bruger vi det?
const mongoose = require("mongoose")

async function connectDatabase() {
    try {
        // FORKLAR: Hvad gør mongoose.connect(), og hvorfor står der "await" foran?
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Forbundet til MongoDB!")
    } catch (error) {
        // FORKLAR: Hvad er en try/catch, og hvad sker der her, hvis forbindelsen fejler?
        console.error("Kunne ikke oprette forbindelse til MongoDB..", error.message)
    }
}

// FORKLAR: Hvorfor skal vi "module.exports" funktionen?
module.exports = connectDatabase
