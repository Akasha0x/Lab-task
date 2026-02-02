// Get references to DOM elements 
const form = document.getElementById("userForm"); 
const outputDiv = document.getElementById("output"); 

// Listen for form submission 
form.addEventListener("submit", function(event) { 
  event.preventDefault(); // Stop form from refreshing page 

  // Collect input values 
  let username = document.getElementById("username").value.trim(); 
  let age = document.getElementById("age").value.trim(); 

  // Validate input 
  if (username === "" || age === "") { 
    outputDiv.innerHTML = "<p style='color:red;'>Please fill in all fields.</p>"; 
    return; 
  } 

  if (isNaN(age) || age <= 0) { 
    outputDiv.innerHTML = "<p style='color:red;'>Please enter a valid age.</p>"; 
    return; 
  } 

  age = Number(age);

  let ageMessage = "";

  if (age < 18) {
    ageMessage = "<p style='color:orange;'>You are underage.</p>";
  } else if (age > 65) {
    ageMessage = "<p style='color:orange;'>You are overage.</p>";
  }
  else {
    ageMessage = "<p style='color:green;'>You are an adult.</p>";
  }

  // Update DOM with message
  outputDiv.innerHTML = `
    <h3>Hello, ${username}!</h3>
    <p>You are ${age} years old.</p>
    ${ageMessage}
  `;

  outputDiv.style.backgroundColor = "#d9ffd9"; // Change background color 
});