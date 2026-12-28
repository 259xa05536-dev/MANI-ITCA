// Function to add two numbers
function add(a, b) {

    // Add a and b, then display the result in the console
    console.log(a + b);
}


// Function to multiply two numbers
function multiplication() {

    // Declare a variable 'c' and store the multiplication result
    let c = 2 * 7;

    // Display the value of c in the console
    console.log(c);
}


// Arrow function to subtract two numbers
const subtraction = (a, b) => {

    // Subtract b from a and display the result
    console.log(a - b);
};


// Function that accepts two numbers and a callback function
function calculation(a, b, callback) {

    // Add the two numbers and store the result
    let result = a + b;

    // Call the callback function and pass the result as an argument
    callback(result);
}


// Function to display the value received as an argument
function display(value) {

    // Print the received value in the console
    console.log(value);
}


// Call the add function with arguments 5 and 5
add(5, 5); // Output: 10


// Call the multiplication function
multiplication(); // Output: 14


// Call the subtraction arrow function with arguments 6 and 2
subtraction(6, 2); // Output: 4


// Call calculation with 5 and 2, passing display as the callback function
calculation(5, 2, display); // Output: 7
