//STEP 1: Find length of user name
let name1 = prompt("Enter your name:");
alert("Your name has " + name1.length + "characters.");

//STEP 2: Find character at a specified position
let name2 = prompt("Enter your name:");
let position = Number(prompt("Enter a number to find a letter:"));
alert("The letter is:" + name2.charAt(position));

//STEP 3: Concat first and last name
let firstName = prompt("Enter your first nmame.");
let lastName = prompt("Enter your last name:");
alert("Your name is:" + firstName.concat(" " + lastName));

//STEP 4: Find the index of fox
let sentence1 = "The quick brown fox jumps over the lazy dog;"
alert(sentence1.indexOf("fox"));

//STEP 5: Find the last index of fox
let sentence2 = "The quick brown fox jumps over the lazy fox";
alert(sentence2.lastIndexOf("fox"));

//STEP 6: Replace the lazy dog with user name
let sentence3 = "The quick brown fox jump over the lazy dog";
let fullName = prompt("Enter your full name:");
alert(sentence3.replace("the lazy dog, fullName"));

//STEP 7: Search for a word
let sentence4 = "The quick brown fox jumps over the lazy dog";
let searchWord = prompt("Enter a word to search for:");
alert(sentence4.search(searchWord));

//STEP 8: Extract the lazy dog and convert to uppercase
let old_string = "The quick brown fox jumps over the lazy dog";
let new_string = old_string.slice(31);
alert(new_string.toUpperCase());

//STEP 9: Trim spaces and convert to lowercase
let sentence5 ="THE QUICK BROWN FOX JUMPS OVER THE LAZY DOG";
alert(sentence5.trim().toLowerCase());

//STEP 10: Capitalize the first letter
let sentence6 = "the quick brown fox jumps over the lazy dog";
let capitalized = sentence6.charAt(0).toUpperCase() + sentence6.slice(1);
alert(capitalized);
