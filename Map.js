
const arr=[8,3,2,4,12];
console.log(arr.map((x) => x * 2));

const myArray=[8,4,2,0,12];
console.log(myArray.map((x)=>x*3));


function double(arr){
    return 10*arr;
}


const output=arr.map(double);
console.log(output);


function binary(x){
    return x.toString(2);

}

const bOutput=arr.map(binary);
console.log(bOutput);


const yup=arr.map((x)=>x.toString(16));
console.log(yup);


const rhl=arr.map(function hji(x){
    return 10*x;
})
console.log(rhl);

function isOdd(x){
    return x%2!==0
}

const even=arr.filter((x)=>x%2===0);
console.log(even);


const sum=arr.reduce((prev,current)=>prev=prev+current);
console.log(sum);

const users=[
    {
        firstName:"aaru",
        lastname:"gupta",
        age:34
    },
    {
        firstName:"saniya",
        lastname:"gupta",
        age:28
    },
     {
        firstName:"khu",
        lastname:"gupta",
        age:28
    },
     {
        firstName:"nu",
        lastname:"gupta",
        age:28
    }
]

const output1=users.map((x)=>x.firstName+" "+x.lastname)
console.log(output1);




const op=users.reduce(function(acc,curr){
if(acc[curr.age]){
      acc[curr.age]=++acc[curr.age];
}
else{
    acc[curr.age]=1;
}
return acc;
},{})

console.log(op);


const fname=users.filter((x)=>x.age>30).map((x)=>x.firstName)
console.log(fname);
