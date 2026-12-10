import type { Connection, ConnectionOptions, QueryError } from "mysql2/promise";
import mysql from "mysql2/promise";
import type { Planet } from "./types";
import readline from "readline-sync";

export const access: ConnectionOptions = {
    host: "localhost",
    user: "root",
    password: "secret",
    database: "webontwikkeling"
};


async function getPlanet(name: string) {
    let conn: Connection | undefined;
    try {
        conn = await mysql.createConnection(access);
        const [result] = await conn.query<Planet[]>(`SELECT id, name, description FROM planet WHERE name = ?`, [name]);

        if (result.length > 0) {
            return result[0];
        }
    } catch (e) {
        console.error(e);
    } finally {
        await conn?.end();
    }
}

async function addPlanet() {
    const planetName = readline.question("Welke planeet wil je toevoegen: ");
    const planetDescription = readline.question("Geef de beschrijving: ");
    let conn: Connection | undefined;
    try {
        conn = await mysql.createConnection(access);
        await conn.execute<Planet[]>(`INSERT INTO planet (name, description) VALUES (?,?)`, [planetName, planetDescription]);

        // console.log(result);
    } catch (e) {
        console.error(e);
    } finally {
        await conn?.end();
    }
    
}

async function main(): Promise<void> {

    await addPlanet();

    const answer = readline.question("Geef de planeetnaam in: ");

    let planet = await getPlanet(answer);

    console.log(planet);
}
main();

export { }