interface Product {
    name: string;
    category: string;
    price: number;
    quantity: number;
}

const cart: Product[] = [
    { name: "Appels", category: "fruit", price: 0.5, quantity: 6 },
    { name: "Brood", category: "bakkerij", price: 2.4, quantity: 1 },
    { name: "Bananen", category: "fruit", price: 0.3, quantity: 4 },
    { name: "Kaas", category: "zuivel", price: 4.5, quantity: 1 },
    { name: "Croissant", category: "bakkerij", price: 1.2, quantity: 3 }
];

function totalItems(cart: Product[]) {
    return cart.reduce((total, curr) => total + curr.quantity, 0);
}


function mostExpensive(cart: Product[]) {
    return cart.reduce((mostExpensive, curr) => curr.price > mostExpensive.price ? curr : mostExpensive)
}

console.log(totalItems(cart));
console.log(mostExpensive(cart));


type Result = Record<string, number>;

function countByCategory(cart: Product[]) {
    return cart.reduce((result: Result, curr: Product) => {
        if (result[curr.category]) {
            result[curr.category]++;
        } else {
            result[curr.category] = 1
        }
        return result;
    }, {})
}

console.log(countByCategory(cart));

export {}