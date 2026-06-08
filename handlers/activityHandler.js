// Importerer Activity-modellen, så vi kan læse og skrive i databasen.
const Activity = require('../models/Activity')

async function getAllActivities(req, res) {
    // Henter alle aktiviteter fra databasen. await venter på svaret.
    const activities = await Activity.find();
    // Sender aktiviteterne tilbage til klienten som JSON.
    res.json(activities);
}

async function getActivityById(req, res) {
    // Henter id'et fra adressen (/activity/:id).
    const id = req.params.id;

    try {
        // Finder den ene aktivitet med det id.
        const activity = await Activity.findById(id);

        // Findes den ikke, svarer vi med 404 (Not Found).
        if (!activity) {
            return res.status(404).json({ error: "Aktiviteten blev ikke fundet" });
        }

        // Sender den fundne aktivitet tilbage.
        res.json(activity);
    } catch (error) {
        // Ugyldigt id-format ender her. 400 = Bad Request.
        res.status(400).json({ error: "Ugyldigt id" });
    }
}

async function createActivity(req, res) {
    // Opretter en ny aktivitet ud fra de data, klienten sendte i req.body.
    const newActivity = await Activity.create({
        title: req.body.title,
        description: req.body.description,
        date: req.body.date,
        time: req.body.time,
        image: req.body.image,
    });

    // 201 = Created.
    res.status(201).json(newActivity);
}

async function updateActivity(req, res) {
    // Id'et fortæller, hvilken aktivitet der skal opdateres.
    const id = req.params.id;

    try {
        // Opdaterer aktiviteten. { new: true } giver det opdaterede dokument retur.
        const updatedActivity = await Activity.findByIdAndUpdate(
            id,
            {
                title: req.body.title,
                description: req.body.description,
                date: req.body.date,
                time: req.body.time,
                image: req.body.image,
            },
            { new: true }
        );

        // Findes aktiviteten ikke, svarer vi med 404.
        if (!updatedActivity) {
            return res.status(404).json({ error: "Aktiviteten blev ikke fundet" });
        }

        // Sender den opdaterede aktivitet tilbage.
        res.json(updatedActivity);
    } catch (error) {
        res.status(400).json({ error: "Ugyldigt id" });
    }
}

async function deleteActivity(req, res) {
    // Id'et fortæller, hvilken aktivitet der skal slettes.
    const id = req.params.id;

    try {
        // Finder og sletter aktiviteten med det id.
        const deletedActivity = await Activity.findByIdAndDelete(id);

        // Findes aktiviteten ikke, svarer vi med 404.
        if (!deletedActivity) {
            return res.status(404).json({ error: "Aktiviteten blev ikke fundet" });
        }

        // Sender det slettede dokument tilbage.
        res.json(deletedActivity);
    } catch (error) {
        res.status(400).json({ error: "Ugyldigt id" });
    }
}

// Eksporterer funktionerne, så routes-filen kan bruge dem.
module.exports = {
    getAllActivities,
    getActivityById,
    createActivity,
    updateActivity,
    deleteActivity,
};
