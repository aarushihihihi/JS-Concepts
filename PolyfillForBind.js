let myname={
    firstName:"aaru",
    lastName:"gupta"
}


let printMyName=function(city,state,country){
    console.log(this.firstName+" "+this.lastName+" "+city+" "+state +" "+ country);
    
}

let printName=printMyName.bind(myname,"delhi","up","india")
printName("");


Function.prototype.bindMethod=function(...args){
    let obj=this;
    let params=args.slice(1);
    return function(...args2){
obj.apply(args[0],[...params,...args2]);
    }
}


let myBindCall=printMyName.bindMethod(myname,"kkr","harynaa","india");
myBindCall()