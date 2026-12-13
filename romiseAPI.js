


const p1=new Promise((resolve,reject)=>{

setTimeout(()=>{
    reject("p1 rejected")
},3000)

})

const p2=new Promise((resolve,reject)=>{

setTimeout(()=>{
    reject("p2 rejected")
},2000)

})

const p3=new Promise((resolve,reject)=>{

setTimeout(()=>{
    reject("p3 rejected")
},1000)

})
// Promise.allSettled([p1,p2,p3])
Promise.any([p1,p2,p3])
// Promise.race([p1,p2,p3])


// Promise.all([p1,p2,p3])
.then((res)=>{
    console.log(res);
    
})
.catch((err)=>{
    console.error(err);
    console.log(err.errors);
    
    
})