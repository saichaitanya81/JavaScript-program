//promises syntax
const movierating = new Promise((resolve, reject) => {
    let rating = 4.5;
    if(rating>4){
        resolve("good movie")
    }
    else{
        reject("waste of time");
    }
});
movierating.then((result)=>{
    console.log(result);
}).catch((result)=>{
    console.log(result);
})