// 🎂 ===============================
// EFECTO MAQUINA DE ESCRIBIR
// ===============================
function escribirTexto(elemento, texto, velocidad = 60) {
  let i = 0;
  const textoOriginal = texto;
  elemento.textContent = "";

  const cursor = document.createElement("span");
  cursor.textContent = " |";
  cursor.style.opacity = "0.7";

  const intervalo = setInterval(() => {
    if (i < textoOriginal.length) {
      elemento.textContent = textoOriginal.slice(0, i + 1);
      elemento.appendChild(cursor);
      i++;
    } else {
      clearInterval(intervalo);
      cursor.remove();
    }
  }, velocidad);
}

// 🎉 ===============================
// ANIMACIÓN AL CARGAR
// ===============================
window.addEventListener("load", () => {
  escribirTexto(titulo, titulo.textContent, 90);
  setTimeout(() => escribirTexto(subtitulo, subtitulo.textContent, 70), 1500);
  setTimeout(() => escribirTexto(mensaje1, mensaje1.textContent, 30), 3500);
  setTimeout(() => escribirTexto(mensaje2, mensaje2.textContent, 30), 6000);
});

// 🎈 ===============================
// GLOBOS FLOTANDO
// ===============================
function crearGlobo() {
  const g = document.createElement("div");
  g.textContent = "🎈";
  g.style.position = "fixed";
  g.style.left = Math.random() * 100 + "vw";
  g.style.bottom = "-30px";
  g.style.fontSize = "30px";
  g.style.animation = "flotar 8s linear";
  document.body.appendChild(g);
  setTimeout(() => g.remove(), 8000);
}
setInterval(crearGlobo, 1800);

// 💕 ===============================
// CORAZONES AL HACER CLICK
// ===============================
document.addEventListener("click", e => {
  const c = document.createElement("div");
  c.textContent = "💖";
  c.style.position = "fixed";
  c.style.left = e.clientX + "px";
  c.style.top = e.clientY + "px";
  c.style.animation = "subir 1.5s ease-out";
  document.body.appendChild(c);
  setTimeout(() => c.remove(), 1500);
});

// 🎁 ===============================
// BOTÓN SORPRESA
// ===============================
btnSorpresa.addEventListener("click", () => {
  lanzarConfeti();
  alert("🎂 Feliz cumpleaños Corazón de Melón 🍉💖\nQue la vida siempre te sonría ✨");
  if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
});

// 🎊 ===============================
// CONFETI
// ===============================
function lanzarConfeti() {
  for (let i = 0; i < 50; i++) {
    const f = document.createElement("div");
    f.textContent = ["🎉", "🎂", "✨", "💖"][Math.floor(Math.random() * 4)];
    f.style.position = "fixed";
    f.style.left = Math.random() * 100 + "vw";
    f.style.top = "-20px";
    f.style.fontSize = "22px";
    f.style.animation = "caer 3s linear";
    document.body.appendChild(f);
    setTimeout(() => f.remove(), 3000);
  }
}

// 🌈 ===============================
// ANIMACIONES AL SCROLL
// ===============================
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = "1";
      e.target.style.transform = "translateY(0)";
      e.target.style.transition = "1.2s ease";
    }
  });
});

document.querySelectorAll("section, figure").forEach(el => {
  el.style.opacity = "0";
  el.style.transform = "translateY(50px)";
  observer.observe(el);
});

// 🎶 ===============================
// MÚSICA DE FONDO (tecla M)
// ===============================
const musica = new Audio("img-v/music.mp3");
musica.loop = true;

document.addEventListener("keydown", e => {
  if (e.key.toLowerCase() === "m") {
    musica.paused ? musica.play() : musica.pause();
  }
});

// 🎂 ===============================
// PASTEL ANIMADO
// ===============================
const pastel = document.createElement("div");
pastel.textContent = "🎂";
pastel.style.position = "fixed";
pastel.style.bottom = "20px";
pastel.style.right = "20px";
pastel.style.fontSize = "40px";
pastel.style.cursor = "pointer";
pastel.style.animation = "latir 1.5s infinite";
document.body.appendChild(pastel);

pastel.addEventListener("click", () => {
  alert("💌 Deseo secreto concedido ✨");
});

// 🌙 ===============================
// MODO NOCHE (tecla N)
// ===============================
document.addEventListener("keydown", e => {
  if (e.key.toLowerCase() === "n") {
    document.body.classList.toggle("noche");
  }
});

// 🎨 ===============================
// ESTILOS INYECTADOS (ANIMACIONES + MODO NOCHE)
// ===============================
const style = document.createElement("style");
style.innerHTML = `
@keyframes flotar {
  to { transform: translateY(-110vh); opacity: 0; }
}
@keyframes subir {
  to { transform: translateY(-60px); opacity: 0; }
}
@keyframes caer {
  to { transform: translateY(100vh) rotate(360deg); opacity: 0; }
}
@keyframes latir {
  50% { transform: scale(1.2); }
}

/* 🌙 MODO NOCHE */
.noche {
  background: #111 !important;
  color: #fff !important;
}

.noche header,
.noche section,
.noche footer {
  background: #1c1c1c !important;
  color: #fff !important;
  box-shadow: 0 10px 30px rgba(255,255,255,0.05);
}

.noche h1,
.noche h2,
.noche h3,
.noche p,
.noche li,
.noche figcaption {
  color: #fff !important;
}

.noche #btnSorpresa {
  background: linear-gradient(135deg, #ff5fa2, #ff2f92);
}

.noche video {
  box-shadow: 0 0 25px rgba(255,255,255,0.2);
}
`;
document.head.appendChild(style);

