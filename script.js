const canvas = document.getElementById("hearts");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

class Particle {

constructor(type="balloon"){

this.x = Math.random()*canvas.width;
this.y = canvas.height + Math.random()*200;

this.size = Math.random()*30 + 20;

this.speedY = Math.random()*1 + 0.5;
this.speedX = Math.random()*1 - 0.5;

this.type = type;

this.color = `hsl(${Math.random()*360},70%,60%)`;

}

draw(){

if(this.type==="balloon"){

ctx.beginPath();
ctx.arc(this.x,this.y,this.size/2,0,Math.PI*2);
ctx.fillStyle=this.color;
ctx.fill();

ctx.beginPath();
ctx.moveTo(this.x,this.y+this.size/2);
ctx.lineTo(this.x,this.y+this.size+10);
ctx.strokeStyle="#555";
ctx.stroke();

}

if(this.type==="confetti"){

ctx.fillStyle=this.color;
ctx.fillRect(this.x,this.y,6,6);

}

}

update(){

if(this.type==="balloon"){

this.y-=this.speedY;

}else{

this.y+=this.speedY*2;

}

this.x+=this.speedX;

if(this.y<-50 || this.y>canvas.height+50){

this.x=Math.random()*canvas.width;
this.y=canvas.height+50;

}

}

}

for(let i=0;i<40;i++){

particles.push(new Particle("balloon"));

}

for(let i=0;i<80;i++){

particles.push(new Particle("confetti"));

}

function animate(){

ctx.clearRect(0,0,canvas.width,canvas.height);

particles.forEach(p=>{
p.update();
p.draw();
});

requestAnimationFrame(animate);

}

animate();

window.addEventListener("resize",()=>{

canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

});

const reveals=document.querySelectorAll(".reveal");

function revealOnScroll(){

const windowHeight=window.innerHeight;

reveals.forEach(el=>{

const elementTop=el.getBoundingClientRect().top;

if(elementTop<windowHeight-100){

el.classList.add("active");

}

});

}

window.addEventListener("scroll",revealOnScroll);
revealOnScroll();

const btn=document.createElement("button");

btn.innerText="❤️ Нажми для поздравления";

btn.className="birthdayBtn";

document.body.appendChild(btn);

btn.onclick=()=>{

alert("🎉 С Днём Рождения, папа Наим! Пусть каждый день приносит тебе здоровье, счастье и радость!");

};