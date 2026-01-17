const text = localStorage.getItem("qrText");
const bgColor = localStorage.getItem("bgColor");

const qr = qrcode(0, 'H');
qr.addData(text);
qr.make();

const canvas = document.getElementById("qrCanvas");
const size = 250;
canvas.width = size;
canvas.height = size;

const ctx = canvas.getContext("2d");
ctx.fillStyle = bgColor;
ctx.fillRect(0, 0, size, size);

const cellSize = size / qr.getModuleCount();

for (let r = 0; r < qr.getModuleCount(); r++) {
  for (let c = 0; c < qr.getModuleCount(); c++) {
    ctx.fillStyle = qr.isDark(r, c) ? "#000" : bgColor;
    ctx.fillRect(c * cellSize, r * cellSize, cellSize, cellSize);
  }
}

function downloadQR() {
  const link = document.createElement("a");
  link.download = "qr-code.png";
  link.href = canvas.toDataURL();
  link.click();
}

function goBack() {
  window.location.href = "index.html";
}
