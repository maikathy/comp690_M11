//STEP 1: Return a string with letters in alphabetical order
function alphabeticalOrder(str) {
    return str.split("").sort().join("");
}
console.log(alphabeticalOrder("webmaster"));

//STEP 2: Capitalize the first letter of every word
function capitalizeWords(str) {
    return str.split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}
console.log(capitalizeWords("the quick brown fox"));

//STEP 3: Count the number of vowels in a string
function countVowels(str) {
    let matches = str.match(/[aeiou]/gi);
    return matches ? matches.length : 0;
}
console.log(countVowels("The quick brown fox"));

//STEP 4: Generate a random string ID
function makeid(length) {
    let characters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let result = "";

    for (let i = 0; i < length; i++) {
        let randomIndex = Math.floor(Math.random() * characters.length);
        result += characters.charAt(randomIndex);
    }
    return result;
}

console.log(makeid(8));

//STEP 5: Find the longest country name
function Longest_Country_Name(countries) {
    return countries.reduce((longest, country) => {
        return country.length > longest.length ? country : longest;
    });
}

console.log(Longest_Country_Name(["Russia", "Kyrgyzstan", "United States of America"]));
