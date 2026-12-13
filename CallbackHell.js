
// console.log("namaste");


// console.log("js");
// setTimeout(()=>{
//     console.log("helllllllll0");
    
// },5000)

// console.log("session 2");





// api.createOrder(cart,function(orderId){

//     api.proceedToPayment(orderId);
// });


// const promise=createOrder(cart);
// promise.then(function(orderId){
//     proceedToPayment(orderId)
// })


// fetch()




const API='https://jsonplaceholder.typicode.com/posts/1';
const user=fetch(API);

 let prom=user.then((res)=>{
    console.log("a");
    
     return res.json();
})

// console.log(prom);

// console.log(user);

//add to cart proceed to payment sendemail ro user

const cart=["shoes","shirts","socks","pants"];
const promise=createOrder(cart);
promise.then((orderId)=>{
     console.log(orderId);
    
})
.catch((err)=>{
    console.log(err);
    
})
function createOrder(cart){
    const pr=new Promise(function(resolve,reject){
        let orderId="12345"
    if(orderId){
        setTimeout(()=>{

        resolve(orderId)
                },5000)

    }
    if(!orderId){
        reject("not gen")
    }
    })
    return pr;
}



const arr=["aa","bb","c","d"]


function getatat(arr){
    const pr=new Promise(function(resolve,reject){
        if(arr[1]=="aa"){
            resolve("ok");
        }
        else{
            reject("not ok")
        }
    })
    return pr;
}



const ans=getatat(arr);
ans.then((res)=>{
    console.log(res);
    
})
.catch((err)=>{
    console.log(err);
})