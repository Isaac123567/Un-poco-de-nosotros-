const entrar =
document.getElementById("entrar");

const intro =
document.getElementById("intro");

const musica =
document.getElementById("musica");

/* ENTRAR */

entrar.addEventListener(
"click",
function(){

intro.style.opacity =
"0";

setTimeout(function(){

intro.style.display =
"none";

}, 700);

if(musica){

musica.volume = 0.35;

musica.play().catch(
function(){}
);

}

}
);

/* REVEAL */

const reveals =
document.querySelectorAll(
".reveal"
);

function revelar(){

reveals.forEach(function(el){

const top =
el.getBoundingClientRect().top;

const visible =
window.innerHeight - 80;

if(top < visible){

el.classList.add(
"active"
);

}

});

}

window.addEventListener(
"scroll",
revelar
);

revelar();