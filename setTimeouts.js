


// // function x(){
// //     var i=1;
// //     setTimeout(()=>{
// // console.log(i);

// //     },1000)
// // }
// // x();

// // console.log(234567890);


// function set(){
//     for(let i=1;i<=5;i++){
//         setTimeout(()=>{
//             console.log(i);
            
//         },i*1000)
//     }
//     console.log("hellll0");
    
// }
// set();





// // a closure ia s fuct which has its own scope as well as scope of its outer function ,in short it s a function bundleded with its lexical environment

// // say i have a function to add a item in the cart iand a variable is defined as item initialized as 1 // this funciton has a inner fiunction as addItem in which item is being increment by 1so when we call addcart function ,it has stopped executing but this additem will still habe acces to the item variable defined in the addToCart function which meaans it remebers thelexical environment of the outer function


// function addToCart(b){

//     var items=1;
//     function addToItem(n){
//         items++;
//         console.log(items);
//         console.log(b,n);
        
        
//     }

//     return addToItem;
// }

// addToCart("hello","sedrftgyu","dsujhb")("");

// //data hiding --- data privacy function outermost can't have it only access to inner function

// //counter --otherwise would be in global scope


// function Counter(){

//     var coutn=0;
//     this.inc=function increment(){
        
//         coutn++;
//         console.log(coutn);
//     }
//     this.dec=function decrement(){
//         coutn--;
//     }
// }

// var call=new Counter();
// call.inc();


console.log("start");
setTimeout(()=>{
    console.log("callback");
    
},5000)

console.log("end");


let startDate=new Date().getTime();
let endDate=startDate;

while(endDate<startDate+2000){
    endDate=new Date().getTime();
}

console.log("while expires");
