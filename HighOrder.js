function x(){
    console.log("m x");
    
}

function y(x){
    x();
}
y(x);

const radius=[3,4,5,6];


function area(radius){
    return Math.PI*radius*radius;
}

function circumference(radius){
    return 2*Math.PI*radius;
}

Array.prototype.calculate=function(logic){
    const output=[];
    for(let i=0;i<this.length;i++){

    output.push(logic(this[i]));
       
    }
    return output;
}


console.log(radius.calculate(area));
console.log(radius.calculate(circumference));

const kl=radius.map(area);
console.log(kl);
