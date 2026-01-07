const movieinfo={
    movietitle:"OG",
    heroname:"PavanKalyan",
    director:"sujeeth"
};
//to get specific property
console.log(movieinfo.director);//dot property
console.log(movieinfo["heroname"]);//accessor
for(let info in movieinfo){
    console.log(movieinfo[info]);
}
//object.keys
Object.keys(movieinfo).forEach((key)=>{
    console.log(key);
})
//object.values
Object.values(movieinfo).forEach((value)=>{
    console.log(value);
})
//object.entries
Object.entries(movieinfo).forEach((entry)=>{
    console.log(entry[0] +" " + entry[1]);
})
//
const myObj = {
  name: "John",
  age: 30,
  cars: [
    { name: "Ford", models: ["Fiesta", "Focus", "Mustang"] },
    { name: "BMW", models: ["320", "X3", "X5"] },
    { name: "Fiat", models: ["500", "Panda"] },
  ],
};
console.log(myObj.cars[0].models);
//cart object
const cartItems = {
    items:[
        {pid:1, pname: "drone" , pprice: 20000},
        {pid:2, pname:"AC", pprice:30000},
    ],
    shipadd:{
        addline1:"Vadlamudi",
        addline2:"Guntur",
        pincode:522002
    },
    userInfo :{
        userid:132,
        username:"sai"
    },
}
console.log(cartItems.userInfo.username);