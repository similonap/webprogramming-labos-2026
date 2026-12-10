import mysql, { type Connection, type ConnectionOptions, type FieldPacket, type ResultSetHeader, type RowDataPacket } from "mysql2/promise";
import dotenv from "dotenv";
import initialPlanets from "./planets.json" with { type: "json" };
import type { Planet } from "./types.ts";

dotenv.config();

const access: ConnectionOptions = {
    host: process.env.DB_HOST ?? "localhost",
    port: Number(process.env.DB_PORT ?? "3306"),
    user: process.env.DB_USER ?? "root",
    password: process.env.DB_PASSWORD ?? "",
    database: process.env.DB_NAME ?? "webontwikkeling"
};

let databaseConnection: Connection;

export async function getPlanets(): Promise<Planet[]> {
    const [rows] = await databaseConnection.execute<Planet[]>(
        "SELECT id, name, description FROM planet ORDER BY id"
    );
    return rows;
}

export async function getPlanetById(id: number): Promise<Planet | undefined> {
    const [rows] = await databaseConnection.execute<Planet[]>(
        "SELECT id, name, description FROM planet WHERE id = ?", [id]
    );
    return rows[0]
}

export async function deletePlanet(id: number): Promise<void> {
    await databaseConnection.execute("DELETE FROM planet WHERE id = ?", [id]);
}

export async function createPlanet(name: string, description: string): Promise<Planet | undefined> {
    const [result]: [ResultSetHeader, FieldPacket[]] = await databaseConnection.execute("INSERT INTO planet (name, description) VALUES (?,?)", [name, description]);
    
    return await getPlanetById(result.insertId);
}

export async function seedDatabase(): Promise<void> {
    await databaseConnection.execute(`
        CREATE TABLE IF NOT EXISTS planet (
            id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            description VARCHAR(255) NOT NULL
        )
    `);

    const planets: Planet[] = await getPlanets();
    if (planets.length === 0) {
        for (const planet of initialPlanets) {
            await databaseConnection.execute(
                "INSERT INTO planet (id, name, description) VALUES (?, ?, ?)",
                [planet.id, planet.name, planet.description]
            );
        }
        console.log("Database gevuld met de startgegevens.");
    }
}

async function exit(): Promise<void> {
    try {
        await databaseConnection.end();
        console.log("Disconnected from database");
    } catch (error: unknown) {
        console.error(error);
        process.exit(1);
    }
    process.exit(0);
}

export async function connect(): Promise<void> {
    try {
        databaseConnection = await mysql.createConnection(access);
        await seedDatabase();
        console.log("Connected to database");
        process.on("SIGINT", exit);
    } catch (error: unknown) {
        await databaseConnection?.end();
        throw error;
    }
}