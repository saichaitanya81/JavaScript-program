//Asyncawaitdemo
const movierating = () => {
  return new Promise((resolve, reject) => {
    let rating = 3;
    if (rating > 4) {
      resolve("good movie");
    } else {
      reject("bad movie");
    }
  });
};
const result = async () => {
  try {
    const data = await movierating(); //await keyword is used to wait until the promise is resolved or rejected
    console.log(data);
  } catch (error) {
    console.log(error);
  }
};
result();
