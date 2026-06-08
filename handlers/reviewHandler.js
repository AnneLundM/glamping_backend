// Importerer Review-modellen, så vi kan læse og skrive i databasen.
const Review = require('../models/Review')

async function getAllReviews(req, res) {
    // Henter alle anmeldelser fra databasen.
    const reviews = await Review.find();
    res.json(reviews);
}

async function getReviewById(req, res) {
    // Henter id'et fra adressen (/review/:id).
    const id = req.params.id;

    try {
        // Finder den ene anmeldelse med det id.
        const review = await Review.findById(id);

        // Findes den ikke, svarer vi med 404 (Not Found).
        if (!review) {
            return res.status(404).json({ error: "Anmeldelsen blev ikke fundet" });
        }

        res.json(review);
    } catch (error) {
        // Ugyldigt id-format ender her. 400 = Bad Request.
        res.status(400).json({ error: "Ugyldigt id" });
    }
}

async function createReview(req, res) {
    // Opretter en ny anmeldelse ud fra de data, klienten sendte i req.body.
    const newReview = await Review.create({
        name: req.body.name,
        age: req.body.age,
        image: req.body.image,
        review: req.body.review,
        stay: req.body.stay,
    });

    // 201 = Created.
    res.status(201).json(newReview);
}

async function updateReview(req, res) {
    // Id'et fortæller, hvilken anmeldelse der skal opdateres.
    const id = req.params.id;

    try {
        // Opdaterer anmeldelsen. { new: true } giver det opdaterede dokument retur.
        const updatedReview = await Review.findByIdAndUpdate(
            id,
            {
                name: req.body.name,
                age: req.body.age,
                image: req.body.image,
                review: req.body.review,
                stay: req.body.stay,
            },
            { new: true }
        );

        // Findes anmeldelsen ikke, svarer vi med 404.
        if (!updatedReview) {
            return res.status(404).json({ error: "Anmeldelsen blev ikke fundet" });
        }

        res.json(updatedReview);
    } catch (error) {
        res.status(400).json({ error: "Ugyldigt id" });
    }
}

async function deleteReview(req, res) {
    // Id'et fortæller, hvilken anmeldelse der skal slettes.
    const id = req.params.id;

    try {
        // Finder og sletter anmeldelsen med det id.
        const deletedReview = await Review.findByIdAndDelete(id);

        // Findes anmeldelsen ikke, svarer vi med 404.
        if (!deletedReview) {
            return res.status(404).json({ error: "Anmeldelsen blev ikke fundet" });
        }

        res.json(deletedReview);
    } catch (error) {
        res.status(400).json({ error: "Ugyldigt id" });
    }
}

// Eksporterer funktionerne, så routes-filen kan bruge dem.
module.exports = {
    getAllReviews,
    getReviewById,
    createReview,
    updateReview,
    deleteReview,
};
