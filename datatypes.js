let percent=70;
if (percent==90){
    console.log("A");
}else if(percent<=90){
    console.log("B");
}
else if(percent<80){
    console.log("c");
}
//for loop
for (i=1;i<=10;i++){
    console.log(i);
}
//while loop
i=1;
while(i<=10){
    console.log(i);
    i++;
}
//do while loop
i=0;
do{
  console.log(i);
  i++;  
}
while(i<=10)
//es6 new loops
//for of,for in
//this two loops are used to work with iterables(string,array,object)
//for of
let pname=["realme","samsung","lg","oppo"];
for(let names of pname){
    console.log(names);
}  
let pname1 = ["realme", "samsung", "lg", "oppo"];
for (let names in pname1) {
  console.log(pname1[names]);
} 
//for objects
let cinfo={cid:101,
    cname:"sai",
    caddress:"guntur"
}; 
//for in
for(let info in cinfo){
    console.log(cinfo[info]);
}