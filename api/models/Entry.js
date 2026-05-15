// Imports database connection
const db = require("../db/connect");

class Country {

    // Creates Country object from database row
    constructor({ country_id, name, capital,population,languages,fun_fact,map_image_url}) {
        this.country_id = country_id;
        this.name = name;
        this.capital = capital;
        this.population = population;
        this.languages = languages;
        this.fun_fact = fun_fact;
        this.map_image_url = map_image_url;
    }

    // Gets all countries
    static async getAll() {
        // Runs SQL query: Selects all columns and rows from country table
        const response = await db.query("SELECT * FROM country;");
        // Throws error if no countries exist
        if (response.rows.length === 0) {
            throw new Error("No countries available.");
        }
        // Converts database rows into Country objects
        return response.rows.map(c => new Country(c));
    }

    // Gets one country by name
    static async getOneByCountryName(countryName) {
        // $1 acts as a safe placeholder
        const response = await db.query("SELECT * FROM country WHERE LOWER(name) = LOWER($1);", [countryName]);
        // Expects exactly one result
        if (response.rows.length !== 1) {
            throw new Error("Unable to locate country.");
        }
        // Converts database row into Country object
        return new Country(response.rows[0]);
    }

    // Creates a new country
    static async create(data) {
        // Destructures request body
        const {name, capital, population, languages} = data;
        // Checks if country already exists
        const existingCountry = await db.query("SELECT name FROM country WHERE LOWER(name) = LOWER($1)", [name]);
        if (existingCountry.rows.length === 0) {
            // Inserts country into database
            const response = await db.query("INSERT INTO country (name, capital, population, languages) VALUES ($1, $2, $3, $4) RETURNING *;", [name, capital, population, languages]);
            // Returns created country
            return new Country(response.rows[0]);
        } else {
            throw new Error("A country with this name already exists.");
        }
    }

    // Updates country
    async update(data) {
        // Updates capital using SQL UPDATE
        const response = await db.query("UPDATE country SET capital = $1 WHERE name = $2 RETURNING *;", [data.capital, this.name]);
        if (response.rows.length !== 1) {
            throw new Error("Unable to update capital.");
        }
        return new Country(response.rows[0]);
    }

    // Deletes country
    async destroy() {
        // Deletes country from database
        const response = await db.query("DELETE FROM country WHERE name = $1 RETURNING *;", [this.name]);
        if (response.rows.length !== 1) {
            throw new Error("Unable to delete country.");
        }
        return new Country(response.rows[0]);
    }
}

// Exports Country class
module.exports = Country;