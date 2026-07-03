const canvas = document.getElementById("rainCanvas");
const ctx = canvas.getContext("2d");
const hoursRange = document.getElementById("hoursRange");
const hoursLabel = document.getElementById("hoursLabel");
const priceOutput = document.getElementById("priceOutput");

let drops = [];
let width = 0;
let height = 0;
let density = 0;

function resizeRain() {
  const ratio = window.devicePixelRatio || 1;
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = Math.floor(width * ratio);
  canvas.height = Math.floor(height * ratio);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

  density = Math.min(180, Math.max(70, Math.floor(width / 9)));
  drops = Array.from({ length: density }, createDrop);
}

function createDrop() {
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    length: 18 + Math.random() * 34,
    speed: 8 + Math.random() * 13,
    drift: -2.4 + Math.random() * 0.8,
    opacity: 0.16 + Math.random() * 0.24,
  };
}

function drawRain() {
  ctx.clearRect(0, 0, width, height);
  ctx.lineWidth = 1;
  ctx.lineCap = "round";

  drops.forEach((drop) => {
    ctx.strokeStyle = `rgba(216, 239, 255, ${drop.opacity})`;
    ctx.beginPath();
    ctx.moveTo(drop.x, drop.y);
    ctx.lineTo(drop.x + drop.drift * 4, drop.y + drop.length);
    ctx.stroke();

    drop.x += drop.drift;
    drop.y += drop.speed;

    if (drop.y > height + drop.length || drop.x < -30) {
      Object.assign(drop, createDrop(), { y: -drop.length, x: Math.random() * width + 40 });
    }
  });

  requestAnimationFrame(drawRain);
}

function formatHours(value) {
  const hours = Number(value);
  if (hours === 1) return "1 час";
  if (hours > 1 && hours < 5) return `${hours} часа`;
  return `${hours} часов`;
}

function updatePrice() {
  const hours = Number(hoursRange.value);
  const price = 49 + Math.max(0, hours - 1) * 40;
  hoursLabel.textContent = formatHours(hours);
  priceOutput.textContent = `${price} ₽`;
}

window.addEventListener("resize", resizeRain);
hoursRange.addEventListener("input", updatePrice);

resizeRain();
drawRain();
updatePrice();
