


// async function getData(){
//     return "Namaste";
// }

// const data=await getData();
// console.log('data',data);
// // data.then((res)=>{
// //     console.log(res,'res');
    
// // })



const p=new Promise((resolve,reject)=>{
    setTimeout(()=>{

        resolve("yohooooooooooooo")
    },1000)
})
const p2=new Promise((resolve,reject)=>{
    setTimeout(()=>{

        resolve("yohooooooooooooo p2 called ")
    },8000)
})



async function handlePromise() {
    console.log("wdtsfgyh");
    
    const val=await p;
    console.log("helllllllllllllo");
    
    console.log('val;',val);
    const val2=await p2;
    console.log('p2 value',val2);
    
    
}

handlePromise();

//handle Promise
//call stack
