//function in js
//rest parameter
const demo = (a, b, ...c) => {
    console.log(a);
    console.log(b);
    console.log(c);//rest parameter usage
}
demo(10,20,30,40,50);
//default parameters
const addnum = (a=10,b) => {
    console.log(a+b);
}
addnum(10);