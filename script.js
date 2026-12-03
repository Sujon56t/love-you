const enterBtn = document.getElementById("enterBtn");
const cover = document.getElementById("cover");
const main = document.getElementById("main");
const container = document.getElementById("loveContainer");

enterBtn.addEventListener("click", () => {
  cover.style.display = "none";
  main.classList.remove("hidden");
  generateLove();
});

function generateLove() {
  const fonts = [
    "Pacifico",
    "Dancing Script",
    "Great Vibes",
    "Playfair Display",
    "Montserrat"
  ];

  const colors = [
    "#104dd2",
    "#ff6b81",
    "#ffffff",
    "#f5c542",
    "#ff9ff3"
  ];

  for (let i = 0; i < 280; i++) {
    const text = document.createElement("span");
    text.className = "love";
    text.innerHTML = `I love you Farjana ❤️`;

    text.style.fontFamily = fonts[Math.floor(Math.random() * fonts.length)];
    text.style.color = colors[Math.floor(Math.random() * colors.length)];
    text.style.fontSize = Math.floor(Math.random() * 22) + 14 + "px";
    text.style.transform = `rotate(${Math.floor(Math.random() * 10) - 5}deg)`;
    text.style.animationDelay = `${Math.random() * 5}s`;

    container.appendChild(text);
  }
}
