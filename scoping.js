// Declare a global variable named genderType with value "female"
let genderType = "female";
// 2. Create a function named printGender
function printGender() {
let color = "brown";
var age = "45";
  // 3. Creating an if condition that checks whether genderType starts with "female"
  if (genderType.startsWith("female")) {
    // 5. Inside if-block Declaring a age, colour using let and var
    var age = 30;
    let color = "pink";
    // Print the color inside the block and observe which value appears
    console.log("Color inside if-block:", color);
  }
  // 6. Outside the if-block but inside the function, print the value of age
  console.log("Age outside if-block:", age);
  console.log("Color outside if-block:", color); 
}
// 7. Calling the function and printing the value of genderType globally
printGender();
console.log("Global genderType:", genderType);

// 8. Changing the global variable genderType to "male" and observe
console.log("\n--- After changing genderType to 'male' ---");
genderType = "male";
printGender();
console.log("Global genderType:", genderType);