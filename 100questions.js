//Number Question
//1 Sum of Natural Number

function naturalSum(n){
  let sumnat=0;
  while(n>0){
    sumnat+=n;
    n=n-1;
  }
  return sumnat;
}
console.log(naturalSum(5))

//2 Reverse Digits
function reverse(num){
  let number=0; //number=''
   while(num>0){ 
    let lastDigit=num%10;
    number=number*10+lastDigit;// number+=lastDigit;
    num=Math.floor(num/10);
   }
   return number;
}
console.log(reverse(234));

//3 Sum of Digits
function sumOfDigit(n){
  let sum=0;
  while(n>0){
    let lastD=n%10;
    sum+=lastD;
     n=Math.floor(n/10)
  }
  return sum;
}
console.log(sumOfDigit(564));


//4 Palindrome of digits
function palindrome(numb){
  let copy=numb;let rev=0;
   while(numb>0){
    let lastDigi=numb%10;
    rev=rev*10+lastDigi;
    numb=Math.floor(numb/10);
   }
   return rev===copy;
}
console.log(palindrome(24342));

//5 Fibonacci series //0,1,1,2,3,5,8,13
function fibonacci(ser){
  if(ser<=1){
    return ser;
  }
  return fibonacci(ser-1) + fibonacci(ser-2);
}
console.log(fibonacci(6));//exact position number
for(let i=0;i<10;i++){
  console.log(fibonacci(i));//series
};

//Strings Questions
function anagram(str,strtwo){
let s= str.split("").sort().join("");
let st=strtwo.split("").sort().join("");
return s===st
}
console.log(anagram('anagram','gramana'))
console.log(anagram('cat','bat'))

