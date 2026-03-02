export function Sum(x, y) {
    return x + y
}

export function Subtract(a, b) {
    return a - b
}

export function isEven(number) {
    return number % 2 === 0
}

export function Divide(a, b) {
    if(b === 0) {
        throw new Error("Não pode ser 0")
    } 
    return a / b 
}