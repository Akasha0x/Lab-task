// 1. Take two numbers from the user
let num1 = Number(prompt("Enter the first number:"));
let num2 = Number(prompt("Enter the second number:"));

// 2. Anonymous function written as a function expression
let calculateSum = function(a, b) {

    // 3. Validate input using isNaN()
    if (isNaN(a) || isNaN(b)) {
        alert("Invalid input! Please enter numbers only.");
        return;
    }

    // 4. Display the sum
    alert("Sum of the two numbers is: " + (a + b));
    // console.log("Sum:", a + b);
};

calculateSum(num1, num2);
