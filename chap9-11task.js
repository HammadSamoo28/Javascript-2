

// let city = prompt("Enter your city name:");

// if (city && city.toLowerCase() === "karachi") {
//     alert("Welcome to city of lights");
// }


// let gender = prompt("Enter your gender (male or female):");

// if (gender) {
//     gender = gender.toLowerCase();
    
//     if (gender === "male") {
//         alert("Good Morning Sir.");
//     } else if (gender === "female") {
//         alert("Good Morning Ma’am.");
//     } else {
//         alert("Invalid input. Please enter male or female.");
//     }
// }


// let signalColor = prompt("Enter the traffic signal color (Red, Yellow, or Green):");

// if (signalColor) {
//     signalColor = signalColor.toLowerCase();

//     if (signalColor === "red") {
//         alert("Must Stop");
//     } else if (signalColor === "yellow") {
//         alert("Ready to move");
//     } else if (signalColor === "green") {
//         alert("Move now");
//     } else {
//         alert("Invalid signal color entered.");
//     }
// }


// var remainingFuel = Number(prompt("Enter remaining fuel in car (in litres):"));

// if (remainingFuel < 0.25) {
//   alert("Please refill the fuel in your car");
// }


// • Alert displayed? Yes — "given condition for variable a is true".
// • Why: ++a is a pre-increment operator, so a becomes 5 before the === 5 check runs.

// let city = prompt("Enter your city name:");

// if (city && city.toLowerCase() === "karachi") {
//     alert("Welcome to city of lights");
// }


// let gender = prompt("Enter your gender (male or female):");

// if (gender) {
//     gender = gender.toLowerCase();
    
//     if (gender === "male") {
//         alert("Good Morning Sir.");
//     } else if (gender === "female") {
//         alert("Good Morning Ma’am.");
//     } else {
//         alert("Invalid input. Please enter male or female.");
//     }
// }


// let signalColor = prompt("Enter the traffic signal color (Red, Yellow, or Green):");

// if (signalColor) {
//     signalColor = signalColor.toLowerCase();

//     if (signalColor === "red") {
//         alert("Must Stop");
//     } else if (signalColor === "yellow") {
//         alert("Ready to move");
//     } else if (signalColor === "green") {
//         alert("Move now");
//     } else {
//         alert("Invalid signal color entered.");
//     }
// }


// var remainingFuel = Number(prompt("Enter remaining fuel in car (in litres):"));

// if (remainingFuel < 0.25) {
//   alert("Please refill the fuel in your car");
// }


// a. Alert displayed? Yes — "given condition for variable a is true".
//  Why: ++a is a pre-increment operator, so a becomes 5 before the === 5 check runs.

// b. Not displayed. Post-increment b++ evaluates 82 === 83 (false) before incrementing b to 83.

// c.Condition 1: Not displayed (c++ === 13 checks 12 === 13, then c becomes 13).Condition 2: Displayed ("condition 2 is true" — c is now 13).Condition 3: Not displayed (++c < 14 increments c to 14, and 14 < 14 is false).Condition 4: Displayed ("condition 4 is true" — c is 14).  

// d. Displayed ("The cost equals" — 22000 === 22000 is true).   e.First if (true): Displayed ("True").Second if (false): Not displayed.  

// f. Displayed ("car is smaller than cat" — compared alphabetically character-by-character; 'r' has a smaller Unicode/ASCII value than 't').   



// var sub1 = parseFloat(prompt("Enter marks obtained in Subject 1:"));
// var sub2 = parseFloat(prompt("Enter marks obtained in Subject 2:"));
// var sub3 = parseFloat(prompt("Enter marks obtained in Subject 3:"));
// var totalMarks = parseFloat(prompt("Enter total marks:"));

// var obtainedMarks = sub1 + sub2 + sub3;
// var percentage = (obtainedMarks / totalMarks) * 100;
// var grade, remarks;

// if (percentage >= 80) {
//     grade = "A-one";
//     remarks = "Excellent";
// } else if (percentage >= 70) {
//     grade = "A";
//     remarks = "Good";
// } else if (percentage >= 60) {
//     grade = "B";
//     remarks = "You need to improve";
// } else {
//     grade = "Fail";
//     remarks = "Sorry";
// }

// document.write("<h1>Marks Sheet</h1>");
// document.write("Total marks : " + totalMarks + "<br>");
// document.write("Marks obtained : " + obtainedMarks + "<br>");
// document.write("Percentage : " + percentage.toFixed(2) + "%<br>");
// document.write("Grade : " + grade + "<br>");
// document.write("Remarks : " + remarks);


// var secretNumber = 7; // Any integer from 1 to 10
// var guess = parseInt(prompt("Guess the secret number (between 1 and 10):"));

// if (guess === secretNumber) {
//     alert("Bingo! Correct answer");
// } else if (guess + 1 === secretNumber) {
//     alert("Close enough to the correct answer");
// } else {
//     alert("Try again!");
// }


// var num = parseInt(prompt("Enter a number:"));
// if (num % 3 === 0) {
//     alert(num + " is divisible by 3.");
// }


// var num = parseInt(prompt("Enter a number:"));
// if (num % 2 === 0) {
//     alert(num + " is an even number.");
// } else {
//     alert(num + " is an odd number.");
// }


// var temp = parseFloat(prompt("Enter the current temperature:"));

// if (temp > 40) {
//     alert("It is too hot outside.");
// } else if (temp > 30) {
//     alert("The Weather today is Normal.");
// } else if (temp > 20) {
//     alert("Today's Weather is cool.");
// } else if (temp > 10) {
//     alert("OMG! Today's weather is so Cool.");
// }




// var num1 = parseFloat(prompt("Enter the first number:"));
// var num2 = parseFloat(prompt("Enter the second number:"));
// var operation = prompt("Enter operation (+, -, *, /, %):");
// var result;

// if (operation === "+") {
//     result = num1 + num2;
//     alert("Result: " + result);
// } else if (operation === "-") {
//     result = num1 - num2;
//     alert("Result: " + result);
// } else if (operation === "*") {
//     result = num1 * num2;
//     alert("Result: " + result);
// } else if (operation === "/") {
//     if (num2 !== 0) {
//         result = num1 / num2;
//         alert("Result: " + result);
//     } else {
//         alert("Error: Division by zero is not allowed.");
//     }
// } else if (operation === "%") {
//     result = num1 % num2;
//     alert("Result: " + result);
// } else {
//     alert("Invalid operation entered.");
// }