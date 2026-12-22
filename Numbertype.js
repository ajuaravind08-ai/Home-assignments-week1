function numbertype (number) {
    if (number > 0){
        return ('positive');
    } else if (number <0) {
        return ('negative');
    } else {
        return ('neutral')
    }
}
let number = 0;
let result = numbertype (number)
console.log(result);