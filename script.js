let btn=document.querySelector("button")
btn.addEventListener("click",function(){
    let randomcolor=colorgenerator();
    let h3=document.querySelector("h3");
    h3.innerText=randomcolor;
    let div=document.querySelector("div");
    div.style.backgroundColor=randomcolor;
  console.log("color updated");
})

function colorgenerator(){
    let red=Math.floor(Math.random()*225);
    let green=Math.floor(Math.random()*225);
    let blue=Math.floor(Math.random()*225);
     
    let color=`rgb(${red},${green},${blue})`;
    return color;
}