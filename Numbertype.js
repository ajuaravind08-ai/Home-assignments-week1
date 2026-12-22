function numbertype(number) {
    if (number > 0){
        return (positive);
    } else if (number <0) {
        return (negative);
    } else {
        return (zero);
    }
}
let number = 7.5;
let result = numbertype(number);
console.log(result);