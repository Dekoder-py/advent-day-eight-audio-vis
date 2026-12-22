const file = document.getElementById("file");
const audio = document.getElementById("audio");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

file.onchange = () => {
  if (!file.files.length) return;

  audio.src = URL.createObjectURL(file.files[0]);
};

let audioCtx, analyzer, data;

audio.onplay = () => {
  if (!audioCtx) {
    audioCtx = new AudioContext();

    const source = audioCtx.createMediaElementSource(audio);

    analyzer = audioCtx.createAnalyser();

    source.connect(analyzer);
    analyzer.connect(audioCtx.destination);

    analyzer.fftSize = 256;
    analyzer.smoothingTimeConstant = 0.8;

    data = new Uint8Array(analyzer.frequencyBinCount);

    draw();
  }

  audioCtx.resume();
};

ctx.fillStyle = "#cba6f7";

function draw() {
  analyzer.getByteFrequencyData(data);

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const barWidth = canvas.width / data.length;

  for (let i = 0; i < data.length; i++) {
    const height = data[i];

    x = Math.round(i * barWidth);
    ctx.fillRect(x, canvas.height - height, Math.round((i+1) * barWidth) - x, height);
  }
  requestAnimationFrame(draw);
}
