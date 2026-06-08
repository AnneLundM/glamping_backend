const path = require("path")
// dotenv indlæser variablerne fra .env ind i process.env. Skal stå øverst.
require("dotenv").config({ path: path.join(__dirname, ".env") });

const express = require("express");

// "server" er vores Express-app, og "port" er nummeret, den lytter på.
const server = express();
const port = 3042;

// Opretter forbindelsen til MongoDB, når serveren starter.
const connectDatabase = require("./database")
connectDatabase();

// CORS tillader, at en frontend på et andet domæne må kalde vores API.
const cors = require("cors");
server.use(cors());

// Middleware der læser JSON i request-bodyen og gør den til req.body.
server.use(express.json());

// Henter og monterer ruterne, så de bliver aktive på serveren.
let activityRoutes = require('./routes/activityRoutes')
server.use(activityRoutes)

let stayRoutes = require('./routes/stayRoutes')
server.use(stayRoutes)

let reviewRoutes = require('./routes/reviewRoutes')
server.use(reviewRoutes)

server.listen(port, () => {
  console.log(`Serveren kører på http://localhost:${port}`);
});
