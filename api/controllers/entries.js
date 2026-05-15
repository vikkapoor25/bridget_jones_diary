// Imports Country model
const Country = require("../models/Country");

// GET /countries
async function index(req, res) {
    try {
        // Gets all countries from model with getAll() from models
        const countries = await Country.getAll();
        // Sends success response
        res.status(200).json(countries);
    } catch (err) {
        // Sends server error response
        res.status(500).json({ error: err.message });
    }
}

// GET /countries/:name
async function show(req, res) {
    try {
        // Gets route parameter
        const name = req.params.name;
        // Finds country with getOneCountryByName() from models
        const country = await Country.getOneByCountryName(name);
        // Sends success response
        res.status(200).json(country);
    } catch (err) {
        // Sends not found response
        res.status(404).json({ error: err.message });
    }
}

// POST /countries
async function create(req, res) {
    try {
        // Gets request body
        const data = req.body;
        // Creates country with create() from models
        const newCountry = await Country.create(data);
        // Sends created response
        res.status(201).json(newCountry);
    } catch (err) {
        // Sends bad request response
        res.status(400).json({ error: err.message });
    }
}

// PATCH /countries/:name
async function update(req, res) {
    try {
        const name = req.params.name;
        const data = req.body;
        // Finds existing country with getOneCountryByName() from models
        const country = await Country.getOneByCountryName(name);
        // Updates country with update() from models
        const result = await country.update(data);
        // Sends updated response
        res.status(200).json(result);
    } catch (err) {
        res.status(404).json({ error: err.message });
    }
}

// DELETE /countries/:name
async function destroy(req, res) {
    try {
        const name = req.params.name;
        // Finds existing country with getOneCountryByName() from models
        const country = await Country.getOneByCountryName(name);
        // Deletes country with destroy() from models
        await country.destroy();
        // Sends success response with no body
        res.status(204).end();
    } catch (err) {
        res.status(404).json({ error: err.message });
    }
}

// Exports controller functions
module.exports = { index, show, create, update, destroy };