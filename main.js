// ============================================================
// TASK 7.1: JavaScript Setup & Variables
// ============================================================

// Exercise 1: Variable Declarations
let name = "Your Name";
let age = 25;
const birthYear = 2001;
var isStudent = true;

console.log("=== Exercise 1: Variables ===");
console.log("Name:", name);
console.log("Age:", age);
console.log("Birth Year:", birthYear);
console.log("Is Student:", isStudent);

// Type checking
console.log("Type of name:", typeof name);
console.log("Type of age:", typeof age);
console.log("Type of isStudent:", typeof isStudent);


// ============================================================
// Exercise 2: String Operations
// ============================================================
console.log("\n=== Exercise 2: String Operations ===");

let firstName = "John";
let lastName = "Doe";

// Concatenation
let fullName = firstName + " " + lastName;

// Template literals (preferred)
let greeting = `Hello, ${firstName}!`;
let message = `Your name has ${firstName.length} characters`;

// String methods
console.log(fullName.toUpperCase());
console.log(fullName.toLowerCase());
console.log(firstName.charAt(0));
console.log(fullName.includes("John"));
console.log(greeting);
console.log(message);


// ============================================================
// Exercise 3: Comparison & Logical Operators
// ============================================================
console.log("\n=== Exercise 3: Comparison & Logical Operators ===");

// Comparison
console.log(5 > 3);       // true
console.log(5 < 3);       // false
console.log(5 === 5);     // true (strict equality)
console.log(5 == "5");    // true (loose equality)
console.log(5 !== 3);     // true

// Logical
console.log(true && true);    // AND
console.log(true || false);   // OR
console.log(!true);           // NOT


// ============================================================
// TASK 7.2: Control Flow & Loops
// ============================================================

// While loop
console.log("\n=== While Loop ===");
let count = 0;
while (count < 5) {
    console.log(count);
    count++;
}

// For...of (arrays)
console.log("\n=== For...of Loop ===");
const colors = ["red", "green", "blue"];
for (const color of colors) {
    console.log(color);
}

// Build programs:

// 1. Print numbers 1-100
console.log("\n=== 1. Numbers 1-100 ===");
for (let i = 1; i <= 100; i++) {
    console.log(i);
}

// 2. Print only even numbers 1-50
console.log("\n=== 2. Even Numbers 1-50 ===");
for (let i = 1; i <= 50; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

// 3. FizzBuzz
console.log("\n=== 3. FizzBuzz ===");
for (let i = 1; i <= 100; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
    } else if (i % 3 === 0) {
        console.log("Fizz");
    } else if (i % 5 === 0) {
        console.log("Buzz");
    } else {
        console.log(i);
    }
}

// 4. Print a triangle of stars
console.log("\n=== 4. Triangle of Stars ===");
for (let i = 1; i <= 5; i++) {
    console.log("*".repeat(i));
}


// ============================================================
// Mini-Project: Calculator
// ============================================================
console.log("\n=== Mini-Project: Calculator ===");

function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        return "Error: Cannot divide by zero";
    }
    return a / b;
}

function calculate(num1, operator, num2) {
    switch (operator) {
        case "+":
            return add(num1, num2);
        case "-":
            return subtract(num1, num2);
        case "*":
            return multiply(num1, num2);
        case "/":
            return divide(num1, num2);
        default:
            return "Error: Unknown operator";
    }
}

// Test the calculator
console.log("10 + 5 =", calculate(10, "+", 5));
console.log("10 - 5 =", calculate(10, "-", 5));
console.log("10 * 5 =", calculate(10, "*", 5));
console.log("10 / 5 =", calculate(10, "/", 5));
console.log("10 / 0 =", calculate(10, "/", 0));


// ============================================================
// TASK 8.1: Arrays & Array Methods
// ============================================================
console.log("\n=== Task 8.1: Arrays ===");

const numbers = [5, -3, 12, -7, 8, 15, -1, 20, 3];

// 1. Sum of all numbers (using reduce)
const sum = numbers.reduce((acc, num) => acc + num, 0);
console.log("Sum:", sum);

// 2. Filter out negative numbers
const positiveNumbers = numbers.filter(num => num >= 0);
console.log("Positive numbers:", positiveNumbers);

// 3. Find the first number greater than 10
const firstOver10 = numbers.find(num => num > 10);
console.log("First number > 10:", firstOver10);

// 4. Calculate the product of all numbers
const product = numbers.reduce((acc, num) => acc * num, 1);
console.log("Product:", product);


// ============================================================
// TASK 8.2: Objects
// ============================================================
console.log("\n=== Task 8.2: Objects ===");

// Exercise 1: Object Basics
const person = {
    firstName: "John",
    lastName: "Doe",
    age: 30,
    isStudent: false,
    hobbies: ["reading", "coding", "gaming"],
    address: {
        city: "New York",
        country: "USA"
    }
};

// Accessing properties
console.log(person.firstName);           // Dot notation
console.log(person["lastName"]);         // Bracket notation
console.log(person.address.city);        // Nested

// Modifying properties
person.age = 31;
person.email = "john@example.com";      // Add new property
delete person.isStudent;                 // Remove property

console.log("Updated person:", person);


// ============================================================
// Palindrome Checker (Daily Challenge)
// ============================================================
console.log("\n=== Palindrome Checker ===");

function isPalindrome(str) {
    // Ignore case and spaces
    const cleaned = str.toLowerCase().replace(/\s+/g, "");
    const reversed = cleaned.split("").reverse().join("");
    return cleaned === reversed;
}

console.log("racecar →", isPalindrome("racecar"));           // true
console.log("hello →", isPalindrome("hello"));               // false
console.log("A man a plan a canal Panama →", isPalindrome("A man a plan a canal Panama")); // true


// ============================================================
// Mini-Project: Grade Tracker
// ============================================================
console.log("\n=== Mini-Project: Grade Tracker ===");

// Array of student objects
const students = [
    { name: "Alice", grades: [85, 92, 78, 90, 88] },
    { name: "Bob",   grades: [70, 65, 80, 75, 72] },
    { name: "Carol", grades: [95, 98, 100, 92, 97] },
    { name: "Dave",  grades: [55, 60, 58, 62, 50] },
];

function getAverage(grades) {
    return grades.reduce((sum, g) => sum + g, 0) / grades.length;
}

function getLetterGrade(avg) {
    if (avg >= 90) return "A";
    if (avg >= 80) return "B";
    if (avg >= 70) return "C";
    if (avg >= 60) return "D";
    return "F";
}

function trackGrades(studentList) {
    console.log("--- Student Report ---");
    const results = studentList.map(student => {
        const avg = getAverage(student.grades);
        const letter = getLetterGrade(avg);
        console.log(`${student.name}: Average = ${avg.toFixed(2)}, Grade = ${letter}`);
        return { name: student.name, avg, letter };
    });

    // Class statistics
    const classAverages = results.map(r => r.avg);
    const classAvg = getAverage(classAverages);
    const topStudent = results.reduce((top, s) => s.avg > top.avg ? s : top);
    const passing = results.filter(s => s.avg >= 60);

    console.log("\n--- Class Summary ---");
    console.log("Class Average:", classAvg.toFixed(2));
    console.log("Top Student:", topStudent.name, `(${topStudent.avg.toFixed(2)})`);
    console.log("Passing Students:", passing.map(s => s.name).join(", "));
}

trackGrades(students);
