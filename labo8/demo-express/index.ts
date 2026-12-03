import express from "express";
import { data } from "./data.ts"; 
import type { APIUser, Person } from "./types.ts";

const app = express();

app.use(express.static("public"));

app.set("port", 3000);

app.get("/persons", async(req, res) => {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!response.ok) throw new Error("Something went wrong fetching external users");

    const users: APIUser[] = await response.json();

    const mappedUsers: Person[] = users.map((user) => {
        return {
            id: user.id,
            name: user.name
        }
    })

    res.type("json"); // Dit is niet verplicht!
    res.json(mappedUsers);
})

app.get("/", (req, res) => {
    res.type("html");
    res.send(`
        <html>
        <body>
        Hello <strong>World</strong> 
        <img src="/img/willekeurig.png" height="100"/>
        
        !!!!!!

        </body>
        </html>
    `);
});

app.get("/hello", (req, res) => {
    res.type("html");
    res.send("<h1>Hello... is there anyone out there?</h1>");
});

app.use((req, res) => {
    res.type("html");
    res.status(404);
    res.send("<h1>This page was not found!</h1>");
});




app.listen(app.get("port"), () => {
    console.log(`[server] http://localhost:${app.get("port")} was started`);
});
