

/* Botão para o topo */
const btn = document.getElementById("btnTopo");

window.onscroll = function (){
    if(document.documentElement.scrollTop > 200){
        btn.style.display = "block";
    }else{
        btn.style.display = "none";
    }
};

btn.onclick = function(){
    window.scrollTo({top: 0, behavior: 'smooth'});
};
/*///////////////////////////////////////////////////////*/

window.addEventListener("scroll", function(){
    let header = document.querySelector("header");
    header.classList.toggle("shrink", window.scrollY > 50);
});