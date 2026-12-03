import express, { type Express } from "express";
import dotenv from "dotenv";
import path from "path";
import type { Person, Post } from "./types";

dotenv.config();

const app : Express = express();

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(import.meta.dirname, "public")));
app.set('views', path.join(import.meta.dirname, "views"));

app.set("port", process.env.PORT || 3000);



app.get("/", async(req, res) => {
    // https://raw.githubusercontent.com/similonap/json/refs/heads/master/y-clone/posts.json
    const response = await fetch("https://raw.githubusercontent.com/similonap/json/refs/heads/master/y-clone/posts.json");
    if (!response.ok) throw new Error("something went wrong");
    const posts: Post[] = await response.json();


    const q: string = typeof req.query.q === "string" ? req.query.q : "";
    const sortField: string = typeof req.query.sortField === "string" ? req.query.sortField : "name";
    const sortDirection: string = typeof req.query.sortDirection === "string" ? req.query.sortDirection : "asc";

    const filteredPosts: Post[] = posts.filter(post => post.text.includes(q));


    const sortedPosts: Post[] = [...filteredPosts].sort((a,b) => {
        if (sortField === "name") {
            return sortDirection === "asc" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
        } else if (sortField === "username") {
            return sortDirection === "asc" ? a.username.localeCompare(b.username) : b.username.localeCompare(a.username);
        } else {
            return sortDirection === "asc" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
        }
    })



    res.json(sortedPosts);
});


const persons: Person[] = [{id: 0, name: "Andie"}, {id: 1, name: "Sven"}, {id: 2, name: "Mo"}, {id: 3, name: "Joss"}];

let currId: number = 3;

app.get("/redirect",(req,res)=>{
    res.redirect("https://google.com");
})

app.post("/persons", (req, res) => {
    console.log(req.body.name);
    if (req.body === undefined) {
        return res.status(400).json({message: "You should send a body"});
    }
    if (!req.body.name) {
        return res.status(400).json({message: "Person should have name"});
    }
    const person = {id: currId++, ...req.body};

    persons.push(person);

    res.json(persons);
})

app.get("/persons", (req, res) => {
    res.json(persons);
})

app.get("/persons/:id", (req, res) => {
    const id = parseInt(req.params.id);


    res.send(persons.find(person => person.id === id));
});



app.listen(app.get("port"), () => {
    console.log("Server started on http://localhost:" + app.get('port'));
});
