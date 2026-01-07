const arrays = [1, 2, 3, 4, 5];
function rec(num) {
  return num * num;
}
const result = arrays.map((num) => num * num);
console.log(result);
//map
const array=[1,2,3,4,5];
()=>{}
()=>({})
const res =array.map((n)=>({
    val:n,
    sqr:n*n,
}));
console.log(res);
//filter
const nums=[1,2,3,4,5]
function isEven(num){
    return num%2==0;
}
const rlt=nums.filter(isEven);
console.log(rlt)
const rst=nums.filter((num)=>{
    return num%2==0
});