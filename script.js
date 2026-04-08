function scrollToProduk(){
document.getElementById("produk").scrollIntoView({behavior:"smooth"});
}

function siang(){
document.getElementById("lamp").classList.remove("on")
}

function malam(){
document.getElementById("lamp").classList.add("on")
}

const observer=new IntersectionObserver(entries=>{
entries.forEach(e=>{
if(e.isIntersecting){
e.target.classList.add("show")
}
})
})

document.querySelectorAll(".fade").forEach(el=>observer.observe(el))


const canvas=document.getElementById("particles")
const ctx=canvas.getContext("2d")

canvas.width=window.innerWidth
canvas.height=window.innerHeight

let particles=[]

for(let i=0;i<80;i++){
particles.push({
x:Math.random()*canvas.width,
y:Math.random()*canvas.height,
r:Math.random()*2
})
}

function draw(){

ctx.clearRect(0,0,canvas.width,canvas.height)

ctx.fillStyle="white"

particles.forEach(p=>{

ctx.beginPath()
ctx.arc(p.x,p.y,p.r,0,Math.PI*2)
ctx.fill()

p.y+=0.3

if(p.y>canvas.height){
p.y=0
}

})

requestAnimationFrame(draw)

}

draw()

const toggle = document.getElementById("menu-toggle");
const menu = document.getElementById("nav-menu");

toggle.addEventListener("click", () => {
menu.classList.toggle("active");
});