
// // var x=10;
// // a();
// // b();
// // console.log(x);

// // function a(){
// //     var x=100;
// //     console.log(x);
    
// // }

// // function b(){
// //     var x=200;
// //     console.log(x);
    
// // }

// var a=100;
// console.log('value of window.a',window.a);
// function say(){
// var x=90;    
// }
// var g;

// var h=200;
// console.log(this.x);
// console.log('g value : ',g);
// console.log(h);

// console.log(g===undefined);


// i=undefined;
// console.log('u',i);


function a(){
    var b=10;
    function c(){
    console.log(b);
    }
}
a();


var b=function  call(param1){
    console.log("erdtfyguhijk");
    
}

b(1);



var q=function(param1){
    return function xyz(){

    }
}

console.log(q);


const add=(a,b)=>{
    return a+b;
}

console.log(add(3,5));


function x(){

}


setTimeout(function(){
    console.log("helllo ");
    
},5000);


function x(y){
    console.log("x");
    y();
    
}

x(function y(){
    console.log("y");
    
})