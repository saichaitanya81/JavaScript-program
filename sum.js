//reduce
const nums=[1,1,1];
function sum(total,n){
    return total+n;
}
const result=nums.reduce(sum,5);
console.log(result);
const res=nums.reduce((total,n)=>{
    return total+n;
},0);
//input
const user = [
  { name: "A", age: 22 },
  { name: "B", age: 24 },
  { name: "C", age: 22 },
] 
const rlt = {};
user.map((user) => {
     if(rlt[user.age]){
        rlt[user.age]++;
     }else{
       rlt[user.age]=1; 
     }
});
console.log(rlt);