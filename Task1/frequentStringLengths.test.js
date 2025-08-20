const frequentStringLengths = require('./frequentStringLengths');
const { describe, test, expect } = require ('@jest/globals');
describe('frequentStringLengths', () => {
    test('throws TypeError if input is not an array', () => {
        expect(() => frequentStringLengths('not an array')).toThrow(TypeError);
    });

    test('throws TypeError if an element is not a string', () => {
        expect(() => frequentStringLengths(['a', 1, 'b'])).toThrow(TypeError);
    });

    test('returns strings with the most frequent length ', () => {
        const input = ['a', 'ab', 'abc', 'cd', 'def', 'gh'];
        expect(frequentStringLengths(input)).toEqual(['ab', 'cd', 'gh']);
    });

    test('handles tie but keeps only one most frequent length ', () => {
        const input = ['a', 'bb', 'ccc', 'dd', 'eee'];
        expect(frequentStringLengths(input)).toEqual(['ccc', 'eee']);
    });

    test('returns empty array for empty input', () => {
        expect(frequentStringLengths([])).toEqual([]);
    });

    test('works when all strings have the same length', () => {
        const input = ['x', 'y', 'z'];
        expect(frequentStringLengths(input)).toEqual(['x', 'y', 'z']);
    });

});