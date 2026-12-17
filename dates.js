//STEP 1: Get the number of days in a month
let year = 2026;
let month = 8; // Sept (months start at 0)

let daysInMonth = new Date(year, month + 1, 0).getDate();

console.log("Days in the month: " + daysInMonth);

//STEP 2: Get the month name from specified date
let specifiedDate = new Date(2026, 8 ,3);

let monthName = specifiedDate.toLocaleString("en-US", {
    month: "long"
 });

 console.log("Month name:" + monthName);

//STEP 3: Test if it is a weekend
let testDate = new Date(2026, 8, 5);
let dayNumber = testDate.getDay();

if(dayNumber === 0 || dayNumber === 6) {
    console.log("This date is a weekend.");
} else {
    console.log("This is a weekday.");
}

//STEP 4: Get yesterday's day of the week
let yesterday = new Date();
yesterday.setDate(yesterday.getDate() - 1);

let yesterdayName = yesterday.toLocaleString("en-US", {
    weekday:"long"
});

console.log("Yesterday was: " + yesterdayName);

//STEP 5: Get the first letter of today's day
let today = new Date();
let todayName = today.toLocaleString("en-US", {
    weekday:"long"
});

console.log(todayName.charAt(0));
