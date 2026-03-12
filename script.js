window.onscroll=function(){

let winScroll=document.body.scrollTop||document.documentElement.scrollTop;

let height=document.documentElement.scrollHeight-document.documentElement.clientHeight;

let scrolled=(winScroll/height)*100;

document.getElementById("progressBar").style.width=scrolled+"%";

}

let testimonials=document.querySelectorAll(".testimonial");

let index=0;

setInterval(()=>{

testimonials[index].classList.remove("active");

index++;

if(index>=testimonials.length){
index=0;
}

testimonials[index].classList.add("active");

},3000);