// ================= MENU MOBILE =================


const menuMobile = document.querySelector(".menu-mobile");
const navLinks = document.querySelector(".nav-links");


menuMobile.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});




// Fechar menu ao clicar em um link

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});





// ================= ROLAGEM SUAVE =================


document.querySelectorAll('a[href^="#"]').forEach(link => {


    link.addEventListener("click", function(e){


        e.preventDefault();


        const section = document.querySelector(
            this.getAttribute("href")
        );


        section.scrollIntoView({

            behavior: "smooth"

        });


    });


});






// ================= ANIMAÇÃO AO APARECER =================


const sections = document.querySelectorAll(".section");


const observer = new IntersectionObserver((entries)=>{


    entries.forEach(entry=>{


        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }


    });


},{

    threshold:0.2

});



sections.forEach(section=>{

    observer.observe(section);

});







// ================= PARTÍCULAS TECNOLÓGICAS =================


const particlesContainer = document.querySelector(".particles");



for(let i = 0; i < 60; i++){


    const particle = document.createElement("span");


    particle.classList.add("particle");


    particle.style.left = Math.random() * 100 + "%";


    particle.style.top = Math.random() * 100 + "%";


    particle.style.animationDelay =
    Math.random() * 5 + "s";


    particle.style.animationDuration =
    (3 + Math.random() * 5) + "s";



    particlesContainer.appendChild(particle);


}







// ================= EFEITO DE TEXTO DIGITANDO =================


const title = document.querySelector(".hero h1 span");


if(title){


    const text = title.innerHTML;


    title.innerHTML = "";


    let index = 0;



    function typing(){


        if(index < text.length){


            title.innerHTML += text.charAt(index);


            index++;


            setTimeout(typing,120);


        }


    }


    typing();


}







// ================= EFEITO DE BRILHO NOS CARDS =================


const cards = document.querySelectorAll(".card");



cards.forEach(card=>{


    card.addEventListener("mousemove",(e)=>{


        const rect = card.getBoundingClientRect();


        const x = e.clientX - rect.left;


        const y = e.clientY - rect.top;



        card.style.setProperty(
            "--x",
            x + "px"
        );


        card.style.setProperty(
            "--y",
            y + "px"
        );


    });



});