interface Recept {
    naam: string;
    beschrijving: string;
    personen: number;
    ingredienten: Ingredient[]
}

interface Ingredient {
    naam: string;
    hoeveelheid: string;
    prijs: number;
}

const lasagna: Recept = {
    naam: "Lasagna",
    beschrijving: "Mama mia!",
    personen: 4,
    ingredienten: [
        { naam: "lasagnavellen", hoeveelheid: "1 pak", prijs: 3 },
        { naam: "gehakt", hoeveelheid: "500g", prijs: 4 },
        { naam: "ui", hoeveelheid: "1", prijs: 1},
        { naam: "look", hoeveelheid: "1 teentje", prijs: 2}
    ]
}

function printRecept(recept: Recept) {
    console.log(`Recept: ${recept.naam}`);
    console.log(`Beschrijving: ${recept.beschrijving}`);
    console.log(`Personen: ${recept.personen}`);
    console.log(`Ingredienten:`);
    let som: number = 0;
    for (let ingredient of lasagna.ingredienten) {
        console.log(`- ${ingredient.hoeveelheid} ${ingredient.naam}`);
        som += ingredient.prijs;
    }
    console.log(`Totale kostprijs: ${som} euro`)
}

printRecept(lasagna);



interface User {
    name: string
}

const bert: User = { name: "Bert"};

const users: User[] = [
    bert,
    {name: "Bort"},
    {name: "Bart"}
]

console.log(users.includes(bert));

export {}