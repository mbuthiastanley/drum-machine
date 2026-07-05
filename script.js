const pads = document.querySelectorAll(".drum-pad");
const display = document.getElementById("display");

const padNames = {
  Q: "Heater 1",
  W: "Heater 2",
  E: "Heater 3",
  A: "Heater 4",
  S: "Clap",
  D: "Open-HH",
  Z: "Kick-n'-Hat",
  X: "Kick",
  C: "Closed-HH",
};

function triggerPad(key) {
  const audio = document.getElementById(key);
  const pad = audio ? audio.closest(".drum-pad") : null;

  if (!audio || !pad) return;

  audio.currentTime = 0;
  audio.play();

  display.textContent = padNames[key];

  pad.classList.add("pad-active");
  setTimeout(() => pad.classList.remove("pad-active"), 100);
}

pads.forEach((pad) => {
  pad.addEventListener("click", () => {
    triggerPad(pad.dataset.key);
  });
});

document.addEventListener("keydown", (event) => {
  const key = event.key.toUpperCase();
  if (padNames[key]) {
    triggerPad(key);
  }
});