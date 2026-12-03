export function areaCircle(r: number) {
    return Math.PI * r * r;
}

export function areaSquare(s: number) {
    return s * s;
}

export default function areaRectangle(l: number, w: number) {
    return l * w;
}

export function divide(a: number, b: number) {
    if (b === 0) {
        throw new Error("Division by zero is not allowed");
    }
    return a / b;
}