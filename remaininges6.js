//es6+features
//how to define multiple lines in string
// with back tick syntax
let des = `vignans lara institute
it is a good college
nice environment`;
console.log(des);
//strin interpolation
let firstname = "sai";
let lastname = "chaitanya";
console.log(`${firstname}${lastname}`);//$for dynamic sentences
//array destructure
let productname = ["LG","Realme","Vivo"];
let[brand1,brand2,brand3]=productname;
console.log(brand1);
console.log(brand2);
console.log(brand3);
//obj destructing
let movieinfo={
    moviename:"bahubali",
    director:"Rajamouli",
    producer:"shobu yarlagadda",
}
let{moviename,director,producer}=movieinfo;
console.log(moviename);
console.log(director);
console.log(producer);
