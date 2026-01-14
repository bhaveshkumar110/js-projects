let gameSeq=[];
let userSeq=[];

let btns = ["green","red","purple","yellow"];

let started=false;
let level=0;

let h2=document.querySelector("h2");

document.addEventListener("keypress",function(){
    if(started==false){
        console.log("game is started");
        started=true;

        levelUp();
    }
})
 
  function gameflash(btn){
    btn.classList.add("flash");
    setTimeout( function () {
        btn.classList.remove("flash")
    }, 300);

  }

   function userflash(btn){
    btn.classList.add("userflash");
    setTimeout( function () {
        btn.classList.remove("userflash")
    }, 300);

  }


function levelUp(){
    userSeq=[];
    level++
 h2.innerText=`level ${level}`


    let ranIdx=Math.floor(Math.random()*3);
    let randColor=btns[ranIdx];
    let randBtn = document.querySelector(`.${randColor}`)
    gameSeq.push(randColor);
    console.log(gameSeq);
    gameflash(randBtn);
}


function btnpress(){
    let btn=this;
    userflash(btn);

   let userColor=btn.getAttribute("id");
   userSeq.push(userColor);

   checkAns(userSeq.length-1);
}

let allBtn=document.querySelectorAll(".btn");
for(bttn of allBtn){
    bttn.addEventListener("click",btnpress);
}


function checkAns(idx){
     
     
     if(userSeq[idx]===gameSeq[idx]){
        if(userSeq.length==gameSeq.length){
            setTimeout(levelUp,1000);
        }
     }else{
        h2.innerHTML = `game over!your score was <b>${level}</b> <br> Press any key to start.`
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(() => {
             document.querySelector("body").style.backgroundColor="white";
        }, 150);
        reset();
     }
}


function reset(){
    started=false;
    gameSeq=[];
    level=0;
    userSeq=[];
}