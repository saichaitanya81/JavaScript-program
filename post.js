//api calling
const getdetails = async () => {
  //request data gathering logic
  const userid = document.getElementById("userid").value;
  const para = document.getElementById("sample");
  const res = document.getElementById("simple");
  //validation logic
  if(userid == ""){
    alert("please enter userid");
    return;
  }
  //business logic
  para.style.display = "block";
  res.innerHTML = "";
  //calling multiple promises (or) APIs
  try {
    const [userres, postres] = await Promise.all([
      fetch(`https://jsonplaceholder.typicode.com/users/${userid}`),
      fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userid}`),
    ]);
    const userdata = await userres.json();
    const postdata = await postres.json();
    //show result on browser
    res.innerHTML = `
    <h3>${userdata.name}</h3>
    <h2>${userdata.email}</h2>
    <h3>Posts</h3>
    <ul>
    ${postdata.map((item)=>`<li>${item.title} </li>`).join("")} 
   </ul>
  `; 
  } catch (error) {
    res.innerHTML = "something went wrong.";
  }
  };
