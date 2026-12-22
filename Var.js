//using Var function scoped and hoisted to the top of function and it will shadow the global one 
//before the conditon runs and it will print undefined
const browserversion = "chrome";
function getbrowserversion () {
if (browserversion === "chrome") {
    var browserversion = "chrome 120";
}
console.log(browserversion);
}
getbrowserversion ();
