
let count="";

const getData=(name)=>{
    console.log("fetching data....",name);

    // count++;
}

const debouncingMethod=function(fn,delay){
    return function(){
        let context=this;
        let args=arguments;
        let timer;
        clearTimeout(timer);
 timer=setTimeout(()=>{
    fn.apply(context,args);
},delay)
    }
}
const doSomeMagic=debouncingMethod(getData,3000);


const myDtat=()=>{
    console.log("fethcing data....");
    
}

function throttleFunction(fn,delay){
let flag=true;

    return function(...args){
        let context=this;
        if(flag){
            fn.apply(context,args);
            falg=false;
            setTimeout(()=>{
                flag=true;
            },delay)
        }
    }
}

const betterF=throttleFunction(getData,3000)