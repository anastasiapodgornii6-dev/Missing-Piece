
const items = document.querySelectorAll(".draggable");


items.forEach(item => {

let offsetX = 0;
let offsetY = 0;
let dragging = false;



item.addEventListener("mousedown", (event)=>{


dragging = true;


const rect = item.getBoundingClientRect();


offsetX = event.clientX - rect.left;

offsetY = event.clientY - rect.top;


item.style.zIndex = 100;



});





document.addEventListener("mousemove",(event)=>{


if(!dragging) return;



const parent = item.parentElement.getBoundingClientRect();



let x = event.clientX - parent.left - offsetX;

let y = event.clientY - parent.top - offsetY;



item.style.left = x + "px";

item.style.top = y + "px";



});





document.addEventListener("mouseup",()=>{


dragging=false;


});



});



const missingMagnet = document.getElementById("missingMagnet");

const questScreen = document.getElementById("questScreen");


missingMagnet.addEventListener("click", ()=>{

    missingMagnet.style.display="none";

    questScreen.style.display="flex";

});


// появление нового магнита


const button = document.getElementById("findButton");


const newMagnet = document.querySelector(".hidden-magnet");



button.addEventListener("click",()=>{


newMagnet.style.display="block";


});

