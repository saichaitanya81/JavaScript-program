//arrays in js
let pnames = ["Realme","lg","samsung","vivo"];//literal syntax
let price = new Array(20000,30000,50000,40000);//object syntax
console.log(pnames[0]);
for(let names of pnames){
    console.log(names);
}
//for each method
let names = pnames.forEach((values)=> {
    console.log(values);
})
//to add
//push(),unshift(),slice()
pnames.push("oneplus");//it will add in the end
console.log(pnames);
//
pnames.unshift("oppo");//it will add at the starting
console.log(pnames);
pnames.slice(2,0,"nokia","poco");//to add new values in between
console.log(pnames);
//replace
pnames[2]="Apple";//to replace the existing one with new one
console.log(pnames);
//delete
//1.pop() 2.shift() 3.delete operator
pnames.pop();
console.log(pnames);
pnames.shift();
console.log(pnames);
//delete pnames[2];
//to know length
console.log(pnames.length);
//to get portion of array values
//slice
console.log(pnames.slice(2,4));
console.log(pnames.slice(-4,-2));
//sort()
console.log(pnames.sort());
//reverse()
console.log(pnames.reverse());
console.log(price.sort());
console.log(price.reverse());
//array new methods(es6+)
//reduce()
let sum=price.reduce((total,value)=>{
    return total+value;
})
console.log(sum);
//map
const offerPrice=price.map((value)=>{
    return value-5000;
});
console.log(offerPrice);
//to concat arrays
//spread operator
const pnames1=["iphone","nokia"];
console.log(pnames.concat(pnames1))//to combine two arrays
//spread operator
let pnames2=[...pnames, ...pnames1];
console.log(pnames2);
//we need to explore remaining methods
