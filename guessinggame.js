let n = prompt ("what is max range of number");

let right = Math.floor(Math.random()*n) +1;

let guess = prompt ("guess right number");

while (true) {
        if ( guess == right) {
    console.log(`you got it right. random number was ${right}`);
    break;
}
if (guess == "quit") {
    console.log("you are quitiing");
    break;
}
else if (guess < right ) {
    guess = prompt("hint:you number is smaller than right answer! try again");
}
else if (guess > right ) {
    guess = prompt("hint:you number is bigger than right answer! try again");
}
else {
    guess = prompt ("wrong value");
}
}