for (let i = 1; i <= 10; i++) {
  console.log(i);
}

for (let i = 1; i <= 20; i++) {
  if (i % 2 === 0) {
    // condition i%2 is index (%)-remainder divided by 2 and the 0 is even (===) is the strict equality operator  and (==) is the loose equality operator
    console.log(i); //printing
  }
}

function howManyLightsabersDoYouOwn(name) {
  if (name === "zach") {
    return 18;
  } else {
    return 0;
  }
}
console.log(howManyLightsabersDoYouOwn("zach"));

function spEng(sentence) {
  return sentence.toLowerCase().includes("english");
}
console.log(spEng("abcegnglishdef"));

function findNeedle(haystack) {
  const position = haystack.indexOf("needle");
  return "found the needle at position " + position;
}
console.log(findNeedle([2, 3, "needle", "cat", "dog"]));

let num = 0;
if (num > 0) {
  console.log("positive");
} else if (num < 0) {
  console.log("negative");
} else {
  console.log("zero");
}

let age = 11;
if (age >= 18) {
  console.log("you can vote");
} else if (age <= 18) {
  console.log("you can not vote");
}

let score = 95;
if (score >= 90) {
  console.log("A");
} else if (score >= 75) {
  console.log("B");
} else if (score >= 50) {
  console.log("C");
} else if (score <= 50) {
  console.log("F");
}

let Age = 10;
if (Age >= 18) {
  console.log("you can enter");
} else if (Age <= 17) {
  console.log("you can not enter");
}

let number = 16;
if (Number.isInteger(number)) {
  if (Number.isInteger(Math.sqrt(number))) {
    console.log("perfect square");
  }
}

let isOnline = false;
let message = isOnline ? "User is online" : "User is offline";
console.log(message);

let day = "friday";
if (day === "saturday" || day === "sunday") {
  console.log("weekend");
} else {
  console.log("weekday");
}

let isAdult = false;
let hasTicket = true;

if (isAdult && hasTicket) {
  console.log("Access granted");
} else if (!isAdult && hasTicket) {
  console.log("Need guardian");
} else {
  console.log("No access");
}

let Num = 44;
if (Num % 2 === 0 || Num % 2 === 5) {
  console.log("Valid number");
} else {
  console.log("Not valid number");
}

let isRaining = false;
if (isRaining) {
  console.log("Take and umbrella");
} else {
  console.log("You're good to go");
}

function greetUser() {
  console.log("Hello, welcome to the site!");
}
greetUser(); // lesser function

function calculateArea(width, height) {
  return width * height;
}

let area1 = calculateArea(5, 10);
let area2 = calculateArea(3, 7);

console.log("Area 1:", area1); // 50
console.log("Area 2:", area2); // 21

function double(a) {
  return a * 2;
}
let result = double(26);
console.log(result);

function fullName(firstName, lastName) {
  return firstName + "" + lastName;
}

console.log(fullName("Leo ", "King-Baxter"));

function isEven(num) {
  return num % 2 === 0;
}
console.log(isEven());

function greetUser() {
  console.log("hello, student!");
}
greetUser();

function addTwoNumbers(a, b) {
  return a + b;
}
let res = addTwoNumbers(12, 14);
console.log(res);

function greet(name) {
  return "Welcome, " + name;
}
console.log(greet("Michael!"));

function countToFive() {
  for (let i = 1; i <= 5; i++) {
    console.log(i);
  }
}
countToFive();

function printRange(n) {
  for (let i = 1; i <= n; i++) {
    console.log(i);
  }
}
printRange(9);

function printArrayElements(arr) {
  for (let i = 0; i < arr.length; i++) {
    console.log(arr[i]);
  }
}
printArrayElements(["Hello", "to", "the", "world"]);

function getPositiveNumbers(numbers) {
  return numbers % 2 === 0;
}
let getAge = Math.random() * 10;
function getAge(inputString) {
  console.log(getAge + "years old"); // return the girl's correct age as an integer. Happy coding :)
}
