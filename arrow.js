function rec(a){
    if(a<=0){
        return 0;
    }
    return rec(a-1)+a
}
console.log(rec(6))
