// typing
const words=["Web Developer","Problem Solver","Fast Learner"];
let i=0,j=0,del=false;
const el=document.getElementById("typed");

function type(){
  let w=words[i];
  if(!del){
    el.innerText=w.slice(0,j++);
    if(j>w.length){del=true;setTimeout(type,1000);return;}
  }else{
    el.innerText=w.slice(0,j--);
    if(j==0){del=false;i=(i+1)%words.length;}
  }
  setTimeout(type,del?40:80);
}
type();

// scroll animation
const f=document.querySelectorAll(".fade");
window.addEventListener("scroll",()=>{
  f.forEach(el=>{
    if(el.getBoundingClientRect().top < window.innerHeight-100){
      el.classList.add("show");
    }
  });
});

// theme toggle
function toggleTheme(){
  document.body.classList.toggle("light");
}

// cursor
const cursor=document.querySelector(".cursor");
document.addEventListener("mousemove",e=>{
  cursor.style.left=e.clientX+"px";
  cursor.style.top=e.clientY+"px";
});