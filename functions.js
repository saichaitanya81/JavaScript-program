//functions in js
function ShowMessage(){
    //camel syntax
    console.log("hi");
}
ShowMessage();
//function with parameters
function SumOfNum(a,b){
    console.log("sum:",+(a+b));
}
SumOfNum(10,25);
//function with return value
function mulResult(a,b){
   return a*b;
}
const result=mulResult(10,20);
console.log("result:",+result);
//es6 new functions
//arrow function
const first=()=>{
//=> fat arrow notation
    console.log("arrow function");
}
first();
// with parameters
const SumOfNums=(a,b)=>{
    console.log("sum:",+(a+b));
}
SumOfNums(45,21);
// arrow function in a simple way(if it is one statement)
const addnum=(a,b)=>a+b;
console.log("sum:",addnum(20,30));
   //arrow function with return value
   const mulnum=(a,b)=>{
    return a*b;
   }
   const res=mulnum(10,80);
   console.log("res:",+res);
//without return in a simple way
const mulnum1 = (a,b) => a*b;
const res1=mulnum1(3,17);
console.log("res1:"+res1); 
