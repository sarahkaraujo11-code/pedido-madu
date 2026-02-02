const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");
const music = document.getElementById("music");
const romanticText = document.getElementById("romantic-text");

// Mensagem romântica letra por letra
const message = "Madu, meu coração só bate por você 💖";
let index = 0;

function escreverTexto() {
  if(index < message.length) {
    romanticText.innerHTML += message.charAt(index);
    index++;
    setTimeout(escreverTexto, 100);
  }
}

escreverTexto();

// Botão NÃO foge do mouse
noBtn.addEventListener("mouseover", () => {
  const x = Math.random()*300 - 150;
  const y = Math.random()*200 - 100;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
});

// Clique no SIM
yesBtn.addEventListener("click", () => {
  music.play();
  soltarCoracoes();
  soltarConfetes();
});

// Corações
function soltarCoracoes() {
  setInterval(() => {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerText = "💖";
    heart.style.left = Math.random() * window.innerWidth + "px";
    document.body.appendChild(heart);
    setTimeout(()=>heart.remove(),4000);
  },300);
}

// Confetes
function soltarConfetes() {
  setInterval(() => {
    const confetti = document.createElement("div");
    confetti.classList.add("confetti");
    confetti.style.left = Math.random() * window.innerWidth + "px";
    confetti.style.backgroundColor = coresAleatorias();
    document.body.appendChild(confetti);
    setTimeout(()=>confetti.remove(),3500);
  },150);
}

// Cores aleatórias para confetes
function coresAleatorias() {
  const cores=["#ff0a54","#ff477e","#ff7096","#ff85a1","#fbb1bd","#f9bec7"];
  return cores[Math.floor(Math.random()*cores.length)];
}
