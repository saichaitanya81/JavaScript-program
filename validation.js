function validateform(){
    //request data gathering logic
    let name=document.getElementById("user").Value;
    let password=document.getElementById("pass").Value;
    //validation logic
    if(name==""){
        alert("please enter your name");
        return false;
    }
}
