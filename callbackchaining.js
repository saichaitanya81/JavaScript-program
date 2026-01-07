const personinfo = ()=>{
    setTimeout(()=>{
        console.log("info");
        let pid = [1001,1002,1003];
        console.log(pid);
        setTimeout((roll_num)=>{
            const data = {
                name:"sai",
                qualification:"btech"
            }
            console.log(`studentname ${data.name} qulaification ${data.qualification} id is ${roll_num}`);
        },2000,pid[1]);
    },2000);
}
personinfo();