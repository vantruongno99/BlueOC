const sumOfTopTwoIntegers = require('./sumOfTopTwoIntegers');
const { describe, test, expect } = require ('@jest/globals');
describe('sumOfTopTwoIntegers', () => {
  test(' example', () => {
    expect(sumOfTopTwoIntegers([5, 12, 7, 3, 9])).toBe(21); // 12 + 9
  });
  test('handles duplicates', () => {
    expect(sumOfTopTwoIntegers([5, 5, 1])).toBe(10);
  });

  test('throws when fewer than two items', () => {
    expect(() => sumOfTopTwoIntegers([7])).toThrow(/at least two/);
  });

  test('throws when input is not an array', () => {
    expect(() => sumOfTopTwoIntegers('not an array')).toThrow(/array/);
  });

  test('throws when any element is not an integer', () => {
    expect(() => sumOfTopTwoIntegers([1, 2.5])).toThrow(TypeError);
    expect(() => sumOfTopTwoIntegers([1, '2'])).toThrow(TypeError);
    expect(() => sumOfTopTwoIntegers([1, NaN])).toThrow(TypeError);
    expect(() => sumOfTopTwoIntegers([1, Infinity])).toThrow(TypeError);
  });

});
