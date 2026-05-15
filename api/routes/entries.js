// Imports Router from Express
const { Router } = require("express");
// Imports controller functions
const countryController = require("../controllers/countries");
// Creates router object
const countryRouter = Router();

// GET /countries
countryRouter.get("/", countryController.index);
// GET /countries/:name
countryRouter.get("/:name", countryController.show);
// POST /countries
countryRouter.post("/", countryController.create);
// PATCH /countries/:name
countryRouter.patch("/:name", countryController.update);
// DELETE /countries/:name
countryRouter.delete("/:name", countryController.destroy);

// Exports router
module.exports = countryRouter;