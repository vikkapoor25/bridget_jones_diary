// Imports database connection
const db = require("../db/connect");

class Entry {

    // Creates Country object from database row
    constructor({ entry_id, entry_date, title, content}) {
        this.entry_id = entry_id;
        this.entry_date = entry_date;
        this.title = title;
        this.content = content;
    }

    // Gets all entries
    static async getAll() {
        // Runs SQL query: Selects all columns and rows from entry table
        const response = await db.query("SELECT * FROM entries;");
        // Throws error if no entry exist
        if (response.rows.length === 0) {
            throw new Error("No entries available.");
        }
        // Converts database rows into Entry objects
        return response.rows.map(e => new Entry(e));
    }

        // Gets one entry by name 
    static async getEntryByTitle(entryTitle) {
        // $1 acts as a safe placeholder
        const response = await db.query("SELECT * FROM entries WHERE LOWER(title) = LOWER($1);", [entryTitle]);
        // Expects exactly one result
        if (response.rows.length !== 1) {
            throw new Error("Unable to locate diary entry.");
        }
        // Converts database row into Entry object
        return new Entry(response.rows[0]);
    }

    // Gets one entry by id
    static async getEntryById(entryId) {
        // $1 acts as a safe placeholder
        console.log(`hit`)
        const response = await db.query("SELECT * FROM entries WHERE entry_id = $1;", [entryId]);
        // Expects exactly one result
        if (response.rows.length !== 1) {
            throw new Error("Unable to locate diary entry.");
        }
        // Converts database row into Entry object
        return new Entry(response.rows[0]);
    }

    // Creates a new entry
    static async create(data) {
        // Destructures request body
        const {title, content} = data;
        // Gets current date
        const currentDate = new Date().toISOString()
        // data._last_updated_utc = nowUTC
        // Inserts entry into database
        const response = await db.query("INSERT INTO entries (entry_date, title, content) VALUES ($1, $2, $3) RETURNING *;", [currentDate, title, content]);
        // Returns created entry
        return new Entry(response.rows[0]);
    }

    // Updates entry
    async update(data) {
        // Updates content using SQL UPDATE
        const response = await db.query("UPDATE entries SET content = $1 WHERE entry_id = $2 RETURNING *;", [data.content, this.entry_id]);
        if (response.rows.length !== 1) {
            throw new Error("Unable to update entry.");
        }
        return new Entry(response.rows[0]);
    }

    // Deletes entry
    async destroy() {
        // Deletes entry from database
        const response = await db.query("DELETE FROM entries WHERE entry_id = $1 RETURNING *;", [this.entry_id]);
        if (response.rows.length !== 1) {
            throw new Error("Unable to delete entry.");
        }
        return new Entry(response.rows[0]);
    }
}

// Exports Entry class
module.exports = Entry;