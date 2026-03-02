import {test, describe} from "jest"
import { Subtract, Sum, Divide, isEven } from "./calculator";

test("Sum: deve somar corretamente", () => {
    expect(Sum(2,3)).toBe(5)
})

test("Subtract: deve subtrair corretamente", () => {
    expect(Subtract(3,2)).toBe(1)
})

test("isEven: deve retornar True para números pares", () => {
    expect(isEven(6)).toBe(true)
})

test("Divide: deve identificar erro ao dividir por zero", () => {
    expect(() => Divide(4,0)).toThrow("Não pode ser 0")
})