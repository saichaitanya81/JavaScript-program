//promises chaining
/*const cleanroom = ()=>{
    return new Promise((resolve,reject)=>{
        resolve("room is clean");
    })
}
const removegarbage=(message)=>{
    return new  Promise((resolve,reject)=>{
        resolve(message + "garbagw removed");
    })
}
const winicecream = (message) => {
  return new Promise((resolve, reject) => {
    resolve(message + " Icecream is won");
  });
};
cleanroom()
  .then((result) => {
    console.log(result + " -> ");
    return removegarbage(result);
  })
  .then((result) => {
    console.log(result + " -> ");
    return winicecream(result);
  })
  .then((result) => {
    console.log(result + " -> ");
  });
  */
  //execute all promises at atime
Promise.all([cleanroom(), removegarbage("start: "),winicecream("start: ")]).then((message)=>{
    console.log("all tasks completed:");
}); 