const progress = document.querySelector(".progress");
const percent = document.getElementById("percent");
const loader = document.getElementById("loader");
const main = document.getElementById("main");
const cake = document.getElementById("cake");
const knife = document.getElementById("knife");
const sliceSound = document.getElementById("sliceSound");
const bgMusic = document.getElementById("bgMusic");
const flames = document.querySelectorAll(".flame");

let load = 0;

let interval = setInterval(() => {
  load++;
  progress.style.width = load + "%";
  percent.innerText = load + "%";

  if (load >= 18) {
    clearInterval(interval);
    setTimeout(() => {
      loader.style.display = "none";
      main.classList.remove("hidden");
      bgMusic.play();
    }, 800);
  }
}, 80);

cake.addEventListener("click", () => {

  knife.classList.add("move");

  setTimeout(() => {
    cake.classList.add("cut");
    sliceSound.play();

    // Blow candles
    flames.forEach(f => {
      f.style.display = "none";
    });

  }, 1000);
});
