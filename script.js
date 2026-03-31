let timer = null;
let seconds = 0;
let distance = 0.0;
const laps = [];

const timeEl = document.getElementById("time");
const distanceEl = document.getElementById("distance");
const lapsEl = document.getElementById("laps");

const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const resetBtn = document.getElementById("reset");
const lapBtn = document.getElementById("lap");

// Форматування часу
function formatTime(sec) {
  const mins = Math.floor(sec / 60);
  const secs = sec % 60;
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

// Оновлення часу та відстані
function updateTime() {
  seconds++;
  distance += Math.random() * 0.007; // імітація бігу

  timeEl.textContent = formatTime(seconds);
  distanceEl.textContent = distance.toFixed(2);
}

// Почати біг
startBtn.addEventListener("click", () => {
  if (!timer) timer = setInterval(updateTime, 1000);
});

// Зупинити
stopBtn.addEventListener("click", () => {
  clearInterval(timer);
  timer = null;
});

// Скинути
resetBtn.addEventListener("click", () => {
  clearInterval(timer);
  timer = null;
  seconds = 0;
  distance = 0.0;
  laps.length = 0;
  timeEl.textContent = "0:00";
  distanceEl.textContent = "0.00";
  lapsEl.innerHTML = "";
});

// Коло
lapBtn.addEventListener("click", () => {
  const lapTime = formatTime(seconds);
  const lapDistance = distance.toFixed(2);

  const lap = { time: lapTime, distance: lapDistance };
  laps.push(lap);

  const li = document.createElement("li");
  li.textContent = `Час: ${lap.time}, Відстань: ${lap.distance} км`;
  lapsEl.appendChild(li);
});

