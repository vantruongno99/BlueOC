
const frequentStringLengths = (arr) => {
    if (!Array.isArray(arr)) {
        throw new TypeError("Input must be an array of strings");
    }
    if (arr.length === 0) return [];

    const map = new Map();
    for (const s of arr) {
        if (typeof s !== "string") {
            throw new TypeError("All items must be strings");
        }
        const len = s.length;
        map.set(len, (map.get(len) ?? 0) + 1);
    }

    let max = 0;
    let lengthwithmax

    map.forEach((count, length) => {
        if (count > max) {
            max = count;
            lengthwithmax = length;
        }
        if (count === max) {
            lengthWithMax = length; //prefer the later length
        }
    });


    // Return all strings whose length is the most frequent
    return arr.filter(a => a.length === lengthWithMax);
};

module.exports = frequentStringLengths;
