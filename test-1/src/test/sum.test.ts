import { sum } from "..";
import { describe, test } from '@jest/globals'

describe('sum module', () => {
    test('checking for positive numbers', () => {
        let data = sum(2, 3)
        expect(data).toBe(5)
    });
    test('checking for 0s', () => {
        let data = sum(0, 0)
        expect(data).toBe(0)
    });
})