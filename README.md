
<!DOCTYPE html>
<html lang="hi">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Habib AI Video Editor</title>

<style>
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: #090916;
  color: white;
  font-family: Arial, sans-serif;
}

header {
  background: linear-gradient(90deg,#6415df,#a000ff);
  padding: 22px 10px;
  text-align: center;
  font-size: 23px;
  font-weight: bold;
}

.container {
  padding: 16px;
  max-width: 650px;
  margin: auto;
}

h2 {
  color: #c8a4ff;
}

.preview {
  background: #1b1b2e;
  border: 2px solid #8b42ff;
  border-radius: 15px;
  padding: 12px;
  text-align: center;
  min-height: 210px;
}

video {
  width: 100%;
  max-height: 300px;
  display: none;
  border-radius: 10px;
}

.upload {
  display: block;
  background: linear-gradient(90deg,#7728ff,#236aff);
  padding: 20px;
  text-align: center;
  border-radius: 12px;
  margin: 18px 0;
  font-size: 18px;
  font-weight: bold;
  cursor: pointer;
}

input[type=file] {
  display: none;
}

.panel {
  background: #19192b;
  padding: 16px;
  border-radius: 14px;
  margin-top: 16px;
}

button {
  width: 100%;
  padding: 14px;
  margin: 7px 0;
  border: none;
  border-radius: 10px;
  background: #743cff;
  color: white;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
}

button:active {
  opacity: .7;
}

.green {
  background: #00a86b;
}

.red {
  background: #e52d68;
}

.orange {
  background: #ef8b17;
}

input[type=range] {
  width: 100%;
}

footer {
  text-align: center;
  padding: 25px;
  color: #aaa;
}
</style>
</head>

<body>

<header>
🎬 HABIB AI VIDEO EDITOR
</header>

<div class="container">

<h2>आपका वीडियो एडिटर ✨</h2>

<div class="preview">
  <p id="message">🎥 अपना वीडियो यहाँ देखें</p>
  <video id="video" controls playsinline></video>
</div>

<label class="upload" for="file">
  📁 वीडियो अपलोड करें
</label>

<input type="file" id="file" accept="video/*">

<div class="panel">
<h3>🎞️ Video Editing</h3>

<button onclick="playVideo()">▶ Play Video</button>
<button onclick="pauseVideo()">⏸ Pause Video</button>

<h3>Video Volume</h3>
<input type="range" min="0" max="1"
step="0.1" value="1" id="volume">

<h3>Video Speed</h3>
<button onclick="speed(0.5)">0.5x Slow</button>
<button onclick="speed(1)">1x Normal</button>
<button onclick="speed(2)">2x Fast</button>

<button class="green" onclick="downloadVideo()">
⬇ Download Original Video
</button>
</div>

<div class="panel">
<h3>🤖 AI Tools</h3>

<button onclick="demo('AI Video Generator')">
✨ AI Video Generator
</button>

<button class="orange" onclick="demo('AI Auto Captions')">
📝 AI Auto Captions
</button>

<button class="red" onclick="demo('AI Effects')">
🌟 AI Effects
</button>
</div>

</div>

<footer>
Made with ❤️ by Habib
</footer>

<script>
const file = document.getElementById("file");
const video = document.getElementById("video");
const message = document.getElementById("message");

let videoURL = "";

file.addEventListener("change", function() {
  const selected = file.files[0];

  if (!selected) return;

  if (videoURL) URL.revokeObjectURL(videoURL);

  videoURL = URL.createObjectURL(selected);
  video.src = videoURL;
  video.style.display = "block";
  message.style.display = "none";

  video.play().catch(() => {});
});

function playVideo() {
  if (!video.src) {
    alert("पहले वीडियो अपलोड करें!");
    return;
  }
  video.play();
}

function pauseVideo() {
  video.pause();
}

function speed(value) {
  video.playbackRate = value;
}

document.getElementById("volume")
.addEventListener("input", function() {
  video.volume = Number(this.value);
});

function downloadVideo() {
  if (!videoURL) {
    alert("पहले वीडियो अपलोड करें!");
    return;
  }

  const a = document.createElement("a");
  a.href = videoURL;
  a.download = "Habib-My-Video";
  a.click();
}

function demo(name) {
  alert(name + " फीचर अभी तैयार नहीं है। इसे अगले अपडेट में बनाएँगे!");
}
</script>

</body>
</html>

