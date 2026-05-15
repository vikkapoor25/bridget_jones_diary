// Imports Express
const express = require("express");
// Imports CORS middleware
const cors = require("cors");
// Imports country router
const countryRouter = require("./routes/countries");

// Creates Express application/API server
const app = express();
// Allows frontend/backend communication
app.use(cors());
// Allows Express to read JSON request bodies
app.use(express.json());

// Root route
// Provides basic API information and available endpoints
app.get("/", (req, res) => {
    res.send({
        message: "Welcome",
        description: "Countries REST API",
        endpoints: [
            { 
              method: "GET",
              path: "/countries",
              description: "Returns all countries"
            },
            {
              method: "GET",
              path: "/countries/:name",
              description: "Returns a single country by name"
            },
            {
              method: "POST",
              path: "/countries",
              description: "Creates a new country"
            },
            {
              method: "PATCH",
              path: "/countries/:name",
              description: "Updates an existing country"
            },
            {
              method: "DELETE",
              path: "/countries/:name",
              description: "Deletes a country"
            }
        ]
    });
});

// Sends requests starting with /countries to countryRouter
app.use("/countries", countryRouter);

// Exports app
module.exports = app;