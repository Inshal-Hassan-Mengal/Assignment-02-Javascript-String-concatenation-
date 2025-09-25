// 🔹 Task 1: Create a Full Address
// Instruction:
// Ask the user to enter their street, city, and country. Concatenate these values into one full
// address string and display it like:
// "Your full address is: 123 Main St, Springfield, USA"

var street = (prompt(`Enter your street name`));
var city = prompt("enter your city name");
var country = prompt(`enter your country name`);
alert("Your full address is:" + " " + street + ` ` + city + ` ` +country)








// 🔹 Task 2: Make a Custom Username
// Instruction:
// Ask the user to input their first name and a favorite number. Concatenate them to create a
// simple username like:
// "john42"
// Display the result with a message: "Your new username is: john42"

var firstName = prompt("What's your first name?");
var favNumber = prompt("What's your favorite number?");
var username = firstName + favNumber;

console.log("Your new username is: " + username);




// Task 3: Email Generator
// Instruction:
// Ask the user for their first name and last name. Combine them into an email address format
// like:
// "firstname.lastname@example.com"
// Show the result.
// Task 3: Email Generator

// var fName = prompt("Enter your first name:");
// var lName = prompt("Enter your last name");
// var email = fName.toLowerCase() + "." + lName.toLowerCase() + "@example.com";

// console.log("Your new email is: " + email);





// Task 4: Combine Favorite Things
// Instruction:
// Ask the user for their favorite color, animal, and food. Create a sentence like:
// "Your favorite things are: blue dogs and pizza!"
// let favColor = prompt("What's your favorite color?");
// let favAnimal = prompt("What's your favorite animal?");
// let favFood = prompt("What's your favorite food?");

// console.log("Your favorite things are: " + favColor + " " + favAnimal + " and " + favFood + "!");







// Task 5: Quote with Author

// Instruction:
// Ask the user for a quote and the author’s name. Display it in the format:
// "The only limit is your mind." - John Doe

let quote = prompt("Enter a quote you like:");
let author = prompt("Who said it?");

console.log('"' + quote + '" - ' + author);

