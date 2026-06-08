// Importerer Stay-modellen, så vi kan læse og skrive i databasen.
const Stay = require('../models/Stay')

async function getAllStays(req, res) {
    // Henter alle stays fra databasen.
    const stays = await Stay.find();
    res.json(stays);
}

async function getStayById(req, res) {
    // Henter id'et fra adressen (/stay/:id).
    const id = req.params.id;

    try {
        // Finder det ene stay med det id.
        const stay = await Stay.findById(id);

        // Findes det ikke, svarer vi med 404 (Not Found).
        if (!stay) {
            return res.status(404).json({ error: "Opholdet blev ikke fundet" });
        }

        res.json(stay);
    } catch (error) {
        // Ugyldigt id-format ender her. 400 = Bad Request.
        res.status(400).json({ error: "Ugyldigt id" });
    }
}

async function createStay(req, res) {
    // Opretter et nyt stay ud fra de data, klienten sendte i req.body.
    const newStay = await Stay.create({
        title: req.body.title,
        teaser: req.body.teaser,
        description: req.body.description,
        numberOfPersons: req.body.numberOfPersons,
        discountInPercent: req.body.discountInPercent,
        price: req.body.price,
        includes: req.body.includes,
        image: req.body.image,
    });

    // 201 = Created.
    res.status(201).json(newStay);
}

async function updateStay(req, res) {
    // Id'et fortæller, hvilket stay der skal opdateres.
    const id = req.params.id;

    try {
        // Opdaterer opholdet. { new: true } giver det opdaterede dokument retur.
        const updatedStay = await Stay.findByIdAndUpdate(
            id,
            {
                title: req.body.title,
                teaser: req.body.teaser,
                description: req.body.description,
                numberOfPersons: req.body.numberOfPersons,
                discountInPercent: req.body.discountInPercent,
                price: req.body.price,
                includes: req.body.includes,
                image: req.body.image,
            },
            { new: true }
        );

        // Findes opholdet ikke, svarer vi med 404.
        if (!updatedStay) {
            return res.status(404).json({ error: "Opholdet blev ikke fundet" });
        }

        res.json(updatedStay);
    } catch (error) {
        res.status(400).json({ error: "Ugyldigt id" });
    }
}

async function deleteStay(req, res) {
    // Id'et fortæller, hvilket stay der skal slettes.
    const id = req.params.id;

    try {
        // Finder og sletter opholdet med det id.
        const deletedStay = await Stay.findByIdAndDelete(id);

        // Findes opholdet ikke, svarer vi med 404.
        if (!deletedStay) {
            return res.status(404).json({ error: "Opholdet blev ikke fundet" });
        }

        res.json(deletedStay);
    } catch (error) {
        res.status(400).json({ error: "Ugyldigt id" });
    }
}

// Eksporterer funktionerne, så routes-filen kan bruge dem.
module.exports = {
    getAllStays,
    getStayById,
    createStay,
    updateStay,
    deleteStay,
};
