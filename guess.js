let max=prompt("Enter the maximum number");

let random=Math.floor(Math.random()*max)+1;

let guess=prompt("guess the number:");

while(true){
    if (guess==random){
        console.log("You are right! congrats!! Random number was", random);
        break;
    }
    else if(guess=="quit"){
        console.log("user quit");
        break;
    }

    else if(guess<random){
         guess=prompt("hint: Random is greater, try again :");
    }

    else{
         guess=prompt("hint: Random is smaller, try again :");
    }
}