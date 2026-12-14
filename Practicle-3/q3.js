const fs = require('fs');

const text = require('./textProcessing');

const data = fs.readFileSync("file1.txt", "utf8");

console.log("Total Words       :", text.countWords(data));

console.log("Total Lines       :", text.countLines(data));

console.log("Total Characters  :", text.countCharacters(data));

console.log("Total Vowels      :", text.countVowels(data));a