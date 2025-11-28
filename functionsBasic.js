
const randomnumber = Math.floor(Math.random()*100+1);
let userinput;
while (randomnumber != userinput){
    userinput=pompt("enter a number")
if(randomnumber < number(userinput)){
    console.log("number is too high")
}
else if(randomnumber > number(userinput)){
    console.log("number is too low")
}
}
console.log("user guessed the right number")

