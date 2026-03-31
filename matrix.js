function matrixx(numero){
  let num = "";
  for(let i=0; i<=numero; i++){
    for(let j=0; j<=numero; j++){
      
      num = num + "#";
    }
    num = num+"\n";
  }
  console.log(num);
}
matrixx(2);