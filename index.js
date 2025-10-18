const descreaseBtn=document.getElementById("descreaseBtn");
const reset=document.getElementById("reset");
const inscreaseBtn=document.getElementById("inscreaseBtn");
const countLabel=document.getElementById("countLabel");
let count=0;

inscreaseBtn.onclick=function(){
    count++;
    countLabel.textContent=count;
}
descreaseBtn.onclick=function(){
    count--;
    countLabel.textContent=count;
}
reset.onclick=function(){
    count=0;
    countLabel.textContent=count;
}