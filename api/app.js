// Imports Express
const express = require("express");
// Imports CORS middleware
const cors = require("cors");
// Imports country router
const entryRouter = require("./routes/entries");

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
        description: "Entries REST API",
        endpoints: [
            { 
              method: "GET",
              path: "/entries",
              description: "Returns all entries"
            },
            {
              method: "GET",
              path: "/entries/:name",
              description: "Returns a single entry by name"
            },
            {
              method: "GET",
              path: "/entries/:id",
              description: "Returns a single entry by ID"
            },
            {
              method: "POST",
              path: "/entries",
              description: "Creates a new entry"
            },
            {
              method: "PATCH",
              path: "/entries/:name",
              description: "Updates an existing entry"
            },
            {
              method: "DELETE",
              path: "/entries/:name",
              description: "Deletes an entry"
            }
        ]
    });
});

// Sends requests starting with /countries to countryRouter
app.use("/entries", entryRouter);

// Exports app
module.exports = app;