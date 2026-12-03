import readline from "readline-sync";

let aantal : number = readline.questionInt("Hoeveel getallen wil je optellen? ");

let getallen: number[] = [];
for (let i=0;i<aantal;i++) {
    getallen.push(readline.questionInt(`Geef getal ${i+1} in: `));
}
let sum: number = 0;
for (let getal of getallen) {
    sum += getal;
}
console.log(`De som van de getallen is ${sum}`);

export {}