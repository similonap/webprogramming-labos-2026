import { areaCircle, areaSquare, divide } from "./math.ts";
import joske from "./math.ts";
import type { Person } from "./types.ts";
import chalk from "chalk";

console.log(areaSquare(10));

console.log(areaCircle(5));

console.log(joske(10, 5));

let person: Person = {
    name: "Andie Similon",
    age: 40
}

try {
    console.log(divide(10,0));
} catch (e: unknown) {
    if (e instanceof Error) {
        console.error(e.message);
    }
} finally {
    
}

console.log(chalk.blue('Hello') + ' World' + chalk.red('!'));


export {}
