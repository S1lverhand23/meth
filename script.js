const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const slider = document.getElementById("a");
const formulaText = document.getElementById("formula");

const originX = 80;
const originY = canvas.height - 60;

// оси
function drawAxes() {
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = 2;

  ctx.beginPath();
  ctx.moveTo(originX, originY);
  ctx.lineTo(canvas.width - 40, originY);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(originX, originY);
  ctx.lineTo(originX, 40);
  ctx.stroke();
}

// нить y = -x + a
function drawString(a) {
  ctx.strokeStyle = "#4cafef";
  ctx.lineWidth = 2;

  ctx.beginPath();
  ctx.moveTo(originX + a, originY);
  ctx.lineTo(originX, originY - a);
  ctx.stroke();
}

// парабола y = x² / (2a)
function drawParabola(a) {
  ctx.strokeStyle = "yellow";
  ctx.lineWidth = 2;
  ctx.beginPath();

  for (let x = 0; x <= 250; x++) {
    let y = (x * x) / (2 * a);

    let px = originX + x;
    let py = originY - y;

    if (x === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }

  ctx.stroke();
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const a = Number(slider.value);

  // обновляем формулу на сайте
  formulaText.textContent = `y = x² / (2 · ${a})`;

  drawAxes();
  drawParabola(a);
  drawString(a);

  requestAnimationFrame(draw);
}

draw();
