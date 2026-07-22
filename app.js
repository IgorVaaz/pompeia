// Loader
window.addEventListener("load", () => {
    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.style.opacity = "0";
        loader.style.visibility = "hidden";
    }, 600);
});

// Botões Comprar
document.querySelectorAll("button").forEach(botao => {

    botao.addEventListener("click", () => {

        alert("Produto adicionado ao carrinho!");

    });

});

// Efeito no Header
window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if(window.scrollY > 50){

        header.style.background="#ffffffee";
        header.style.backdropFilter="blur(10px)";

    }else{

        header.style.background="#fff";

    }

});

// Scroll Suave
document.querySelectorAll('a[href="#"]').forEach(link=>{

    link.addEventListener("click",e=>{

        e.preventDefault();

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    });

});