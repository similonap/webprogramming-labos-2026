import express, { type Express } from "express";
import dotenv from "dotenv";
import path from "path";
import { connect, createPlanet, deletePlanet, getPlanetById, getPlanets } from "./database.ts";
import type { Planet } from "./types.ts";

dotenv.config();

const app : Express = express();

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(import.meta.dirname, "public")));
app.set('views', path.join(import.meta.dirname, "views"));

app.set("port", process.env.PORT || 3000);

app.get("/planets", async(req, res) => {
    const planets : Planet[] = await getPlanets();
    res.json(planets);
});

app.get("/planets/:id", async(req,res) => {
    const id : number = Number(req.params.id);

    const planet : Planet | undefined = await getPlanetById(id);

    if (!planet) {
        res.status(404);
        res.json({error: "Planet not found with id " + id})
    }

    res.json(planet);
});

app.post("/planets", async(req, res) => {
    const name: string = req.body.name;
    const description: string = req.body.description;

    if (typeof name !== "string" || name.trim().length === 0 || name.length > 100) {
        res.status(400).json({ error: "Geef een name van 1 tot 100 tekens." });
        return;
    }

    if (typeof description !== "string" || description.trim().length === 0 || description.length > 255) {
        res.status(400).json({ error: "Geef een description van 1 tot 255 tekens." });
        return;
    }

    const planet : Planet | undefined = await createPlanet(name.trim(), description.trim());

    if (!planet) {
        return res.status(500).json({error: "Planet was not created. Something went kaboom!"});
    }

    res.json(planet);




})

app.delete("/planets/:id", async(req, res) => {
    const id : number = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        res.status(400).json({ error: "Ongeldig id." });
        return;
    }

    const planet: Planet | undefined = await getPlanetById(id);
    if (!planet) {
        return res.status(404). json({error: "Planet not found"});
    }

    await deletePlanet(id);
    
    res.status(204).send();

})

app.listen(app.get("port"), async() => {
    await connect();
    console.log("Server started on http://localhost:" + app.get('port'));
});
