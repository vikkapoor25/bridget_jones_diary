// Imports Router from Express
const { Router } = require("express");
// Imports controller functions
const entryController = require("../controllers/entries");
// Creates router object
const entryRouter = Router();

// GET /entries
entryRouter.get("/", entryController.index);
// GET /entries/:title
entryRouter.get("/:title", entryController.showTitle);
// GET /entries/:id
entryRouter.get("/:id", entryController.showId);
// POST /entries
entryRouter.post("/", entryController.create);
// PATCH /entries/:title
entryRouter.patch("/:title", entryController.update);
// DELETE /entries/:title
entryRouter.delete("/:title", entryController.destroy);

// Exports router
module.exports = entryRouter;