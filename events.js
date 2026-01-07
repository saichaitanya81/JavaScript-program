//event logic
let btnvalue = document.getElementById("demo");
let h2=document.getElementById("info").value;
let uname=document.getElementById("firstname")
let uval=document.getElementById("sam")
function first(){
    alert("hi");
}
function second(){
    alert("hello");
}
const overlogic=()=>{
    infovalue.style.color="blue";

}
const outlogic=()=>{
    infovalue.style.color="";
}
const unamevalue=()=>{
    let name=uname.value;
    uValue.textContent = name;
}
//btnvalue.onclick= first();
//btnvalue.onclick=second();
//about add event listener
btnvalue.addEventListener("click",first);
btnvalue.addEventListener("click",second);
infovalue.addEventListener("onmouseover", overlogic);
infovalue.addEventListener("onmouseout",outlogic);
uname.addEventListener("input",unamevalue);
