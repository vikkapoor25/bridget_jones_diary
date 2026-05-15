// Imports Entry model
const Entry = require("../models/Entry");

// GET /entries
async function index(req, res) {
    try {
        // Gets all entries from model with getAll() from models
        const entries = await Entry.getAll();
        // Sends success response
        res.status(200).json(entries);
    } catch (err) {
        // Sends server error response
        res.status(500).json({ error: err.message });
    }
}

// GET /entries/:title
async function showTitle(req, res) {
    try {
        // Gets route parameter
        const title = req.params.title;
        // Finds entry with getEntryByTitle() from models
        const entry = await Entry.getEntryByTitle(title);
        // Sends success response
        res.status(200).json(entry);
    } catch (err) {
        // Sends not found response
        res.status(404).json({ error: err.message });
    }
}

// GET /entries/:id
async function showId(req, res) {
    try {
        
        // Gets route parameter
        const id = parseInt(req.params.id);
        console.log(id)
        // Finds entry with getEntryById() from models
        const entry = await Entry.getEntryById(id);
        // Sends success response
        res.status(200).json(entry);
    } catch (err) {
        // Sends not found response
        res.status(404).json({ error: err.message });
    }
}

// POST /entries
async function create(req, res) {
    try {
        // Gets request body
        const data = req.body;
        // Creates entry with create() from models
        const newEntry = await Entry.create(data);
        // Sends created response
        res.status(201).json(newEntry);
    } catch (err) {
        // Sends bad request response
        res.status(400).json({ error: err.message });
    }
}

// PATCH /entries/:title
async function update(req, res) {
    try {
        const id = parseInt(req.params.id);
        const data = req.body;
        // Finds existing entry with getEntryByTitle() from models
        const entry = await Entry.getEntryById(id);
        // Updates entry with update() from models
        const result = await entry.update(data);
        // Sends updated response
        res.status(200).json(result);
    } catch (err) {
        res.status(404).json({ error: err.message });
    }
}

// DELETE /entries/:title
async function destroy(req, res) {
    try {
        const id = parseInt(req.params.id);
        // Finds existing entry with getEntryByTitle() from models
        const entry = await Entry.getEntryById(id);
        // Deletes entry with destroy() from models
        await entry.destroy();
        // Sends success response with no body
        res.status(204).end();
    } catch (err) {
        res.status(404).json({ error: err.message });
    }
}

// Exports controller functions
module.exports = { index, showTitle, showId, create, update, destroy };