// using let 
const browserversion = "chrome";
function getbrowserversion(){
    if (browserversion === "chrome"){
        let browserversion = "chrome 120";
        console.log("inside block:",browserversion);
    }
    console.log("outside block:", browserversion);
}
getbrowserversion ();