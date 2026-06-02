const path = require("path")
// FORKLAR: Hvad gør dotenv, og hvorfor skal det stå allerøverst i filen?
require("dotenv").config({ path: path.join(__dirname, ".env") });

const express = require("express");

// FORKLAR: Hvad er "server" her, og hvad bruger vi "port" til?
const server = express();
const port = 3042;

// FORKLAR: Hvorfor kalder vi connectDatabase()?
const connectDatabase = require("./database")
connectDatabase();

// FORKLAR: Hvad er cors, og hvorfor har vi brug for det?
const cors = require("cors");
server.use(cors());

// FORKLAR: Hvad gør express.json()?
server.use(express.json());

let activityRoutes = require('./routes/activityRoutes')

// FORKLAR: Hvad betyder det, at vi "bruger" (server.use) vores activityRoutes?
server.use(activityRoutes)

/* ROUTES */

// OPGAVE: stays og reviews ligger stadig her i server.js.
// Det er DEM, I skal flytte ud i models/, handlers/ og routes/ —
// præcis som activities er gjort. Slet dem herfra, når I er færdige.
let stays = require("./stays.json");
let reviews = require("./reviews.json");

server.get("/stays", (req, res) => {
  res.json(stays);
});

server.get("/reviews", (req, res) => {
  res.json(reviews);
});

server.listen(port, () => {
  console.log(`Serveren kører på http://localhost:${port}`);
});
