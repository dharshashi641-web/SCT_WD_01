const navbar = document.querySelector(".navbar");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 50){

        navbar.style.background="rgba(6,20,38,0.95)";
        navbar.style.boxShadow="0 10px 30px rgba(0,0,0,0.3)";

    }else{

        navbar.style.background="rgba(6,20,38,0.85)";
        navbar.style.boxShadow="none";

    }

});



const menu=document.querySelector(".menu");
const navLinks=document.querySelector(".nav-links");


if(menu && navLinks){

menu.addEventListener("click",()=>{

    navLinks.classList.toggle("active");

});

}



document.querySelectorAll(".nav-links a").forEach(link=>{

link.addEventListener("click",()=>{

    if(navLinks){

        navLinks.classList.remove("active");

    }

});

});





document.addEventListener("click",(e)=>{

if(
window.innerWidth <= 768 &&
!navLinks.contains(e.target) &&
!menu.contains(e.target)
){

navLinks.classList.remove("active");

}

});







document.querySelectorAll('a[href^="#"]').forEach(link=>{

link.addEventListener("click",function(e){


const target=document.querySelector(
this.getAttribute("href")
);


if(target){

e.preventDefault();


target.scrollIntoView({

behavior:"smooth",
block:"start"

});


}

});

});








const revealElements=document.querySelectorAll(
".about-image,.about-content,.service-card,.tech-card,.project-card,.why-card,.testimonial-card,.internship,.contact"
);


const observer=new IntersectionObserver((entries)=>{


entries.forEach(entry=>{


if(entry.isIntersecting){

entry.target.classList.add("show");

}

});


},{
threshold:0.15
});



revealElements.forEach(element=>{

observer.observe(element);

});







const counters=document.querySelectorAll(".hero-stats h2");

let started=false;


function startCounter(){


const stats=document.querySelector(".hero-stats");


if(!stats) return;


const position=stats.getBoundingClientRect().top;


if(position < window.innerHeight && !started){


started=true;


counters.forEach(counter=>{


let target=parseInt(counter.innerText);

let count=0;


let timer=setInterval(()=>{


count++;


counter.innerText=count+"+";


if(count>=target){

clearInterval(timer);

}


},30);


});


}

}


window.addEventListener("scroll",startCounter);








document.querySelectorAll(
".primary-btn,.secondary-btn,.quote-btn"
).forEach(button=>{


button.addEventListener("click",()=>{


button.style.transform="scale(.95)";


setTimeout(()=>{

button.style.transform="";

},150);


});


});








const sections=document.querySelectorAll("section[id]");


window.addEventListener("scroll",()=>{


let current="";


sections.forEach(section=>{


let top=section.offsetTop-200;


if(window.scrollY>=top){

current=section.id;

}


});



document.querySelectorAll(".nav-links a").forEach(link=>{


link.style.color="#d8e5f5";


if(link.getAttribute("href")==="#"+current){

link.style.color="#38bdf8";

}


});


});








const applyBtn=document.getElementById("applyBtn");


if(applyBtn){

applyBtn.addEventListener("click",()=>{


window.open(
"https://skillcrafttech.com/",
"_blank"
);


});

}