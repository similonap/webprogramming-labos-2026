import data from "./persons.json" with { type: "json"};

interface Person {
    name: string;
    age: number;
    address?: Address;
}

interface Address {
    street: string;
    number: number;
    city: string;
}


const persons: Person[] = data;

for (let person of persons) {
    console.log(person.name);
    console.log(person.age);
    console.log(`${person.address.street} ${person.address!.number} ${person.address!.city}`);
    
}



export {}