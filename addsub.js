const number = new Promise((resolve,reject)=>{
    let number = Math.floor(Math.random() * 10);
    console.log(number);
    if(number>4){
        resolve("positive")
    }
    else{
        reject("negative")
    }
});
number.then((result)=>{
    console.log(result);
}).catch((result)=>{
    console.log(result);
});
