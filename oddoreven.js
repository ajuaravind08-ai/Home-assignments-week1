function isoddoreven (number) {
    if (number % 2 === 0){
        return "Even";
    }
    else {
        return "Odd";
    }
}
let number = 7.5; 
let result = isoddoreven (number);
console.log(result);