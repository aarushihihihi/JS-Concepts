// function outer() {
//     let outerVar = "I'm in the outer scope!";

//     function inner() {
//         console.log(outerVar);
//     }
// return inner;}


// var z=outer();
//  z();


// // closure();
// // closure();
// const counter = (function () {
//     let count = 0;

//     return {
//         increment: function () {
//             count++;
//             console.log(count);
//         },
//         reset: function () {
//             count = 0;
//             console.log("Counter reset");
//         },
//     };
// })();

// counter.increment(); 
// counter.increment(); 
// counter.reset();



function x(){
    var a=90;
    console.log(a);
    
    function y(){
        var b=100;
        function z(){
            console.log(a,b);
            
        }
        z();

    }
    y();
}
x();


ghi();
function ghi(){
    console.log("ghi");
    
}

// function (){

// }
// gh();
var gh=function (){
    console.log("cfvgbhjnm");
    
}
