const sumOfTopTwoIntegers = (arr) => {

    if (!Array.isArray(arr) || arr.length < 2) {
        throw new Error('Input must be an array with at least two integers.');
    }

    for (const a of arr) {
        if (!Number.isInteger(a)) {
            throw new TypeError(`Invalid value: ${a}. All items must be integers.`);
        }
    }

    // Sort in descending order
    const sortedArray = [...arr].sort((a, b) => b - a);

    return sortedArray[0] + sortedArray[1];
}

module.exports = sumOfTopTwoIntegers;
