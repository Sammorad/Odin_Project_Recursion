function fibs(n){
    //function to generate fibonnaci sequence by interation 
    let l = [0,1]
    for (let i = 2; i < n; i++){
        let G = l[i-1] + l[i-2]
        l.push(G)


    }
    console.log(l)
}

fibs(8)

function fibsRec(n){
//Generate fibonancci sequence by recursion 
   if (n<=1){
    return [0]
   }
   else if (n==2){
    return [0,1]
   }
   else{
    const seq = fibsRec(n-1)
    seq.push(seq[seq.length -1] + seq[seq.length -2])
    return seq
   }
}




console.log(fibsRec(8))