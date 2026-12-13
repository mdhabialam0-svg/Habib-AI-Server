
<!DOCTYPE html>
<html lang="hi">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Habib AI Video Editor Pro</title>
<style>
:root{--bg:#0c0d18;--panel:#191b2d;--accent:#168cff;--text:#fff}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--text);font-family:Arial,sans-serif}
header{text-align:center;padding:22px 12px;background:#15172a;border-bottom:1px solid #333}
header h1{margin:0;color:#55aaff;font-size:25px}
header p{color:#bbb}
main{max-width:850px;margin:auto;padding:14px}
.card{background:var(--panel);padding:15px;border:1px solid #34364b;border-radius:14px;margin-bottom:14px}
h2{font-size:19px;margin:0 0 14px}
#stage{position:relative;background:#05060b;border-radius:12px;overflow:hidden;min-height:220px;display:flex;align-items:center;justify-content:center}
#video{display:block;width:100%;max-height:55vh;object-fit:contain}
#overlay{position:absolute;left:5%;right:5%;bottom:12%;text-align:center;font-size:28px;font-weight:bold;color:white;text-shadow:2px 2px 5px black;pointer-events:none;overflow-wrap:anywhere}
.placeholder{color:#aaa;text-align:center;padding:55px 10px}
button,.filelabel{border:0;border-radius:10px;padding:12px 15px;background:var(--accent);color:white;font-weight:bold;cursor:pointer;display:inline-block;margin:4px}
button.secondary{background:#393d55}
button.danger{background:#b93445}
button:disabled{opacity:.45}
input[type=file]{display:none}
input[type=text],input[type=number],select,textarea{width:100%;padding:11px;border-radius:8px;border:1px solid #454960;background:#101323;color:white;margin:5px 0 12px}
textarea{min-height:75px}
input[type=range]{width:100%;accent-color:#168cff}
label{display:block;color:#ddd;margin-top:10px}
.row{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.status{padding:10px;background:#101323;border-radius:8px;color:#a9d5ff;margin-top:10px;overflow-wrap:anywhere}
.tools{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.tools button{margin:0}
small{color:#aaa}
#storyResult{white-space:pre-wrap;line-height:1.7;overflow-wrap:anywhere}
@media(max-width:500px){.row,.tools{grid-template-columns:1fr}}
</style>
</head>
<body>

<header>
<h1>Habib AI Video Editor Pro</h1>
<p>Mobile Video Editing Studio</p>
</header>

<main>

<section class="card">
<h2>1. वीडियो अपलोड और प्रीव्यू</h2>
<label class="filelabel">वीडियो चुनें
<input id="videoFile" type="file" accept="video/*">
</label>

<div id="stage">
<div class="placeholder" id="placeholder">अपना वीडियो यहाँ अपलोड करें</div>
<video id="video" playsinline hidden></video>
<div id="overlay"></div>
</div>

<div class="tools" style="margin-top:12px">
<button onclick="playVideo()">▶ Play</button>
<button class="secondary" onclick="pauseVideo()">Ⅱ Pause</button>
</div>

<label>वीडियो टाइमलाइन</label>
<input id="seek" type="range" min="0" max="100" value="0">

<div class="row">
<div><small>समय: <span id="current">0:00</span></small></div>
<div><small>कुल समय: <span id="duration">0:00</span></small></div>
</div>

<div class="status" id="status">वीडियो अपलोड करने के लिए तैयार।</div>
</section>

<section class="card">
<h2>2. वीडियो कट / Trim</h2>
<label>शुरुआत का समय (सेकंड)</label>
<input id="trimStart" type="number" min="0" value="0" step="0.1">
<label>अंत का समय (सेकंड)</label>
<input id="trimEnd" type="number" min="0" value="0" step="0.1">
<button onclick="previewTrim()">Trim Preview</button>
<small>एक्सपोर्ट चुने हुए समय के बीच का वीडियो बनाएगा।</small>
</section>

<section class="card">
<h2>3. स्पीड और वॉल्यूम</h2>
<label>वीडियो स्पीड</label>
<select id="speed" onchange="changeSpeed()">
<option value="0.5">0.5x Slow</option>
<option value="1" selected>1x Normal</option>
<option value="1.5">1.5x Fast</option>
<option value="2">2x Fast</option>
</select>

<label>वॉल्यूम</label>
<input id="volume" type="range" min="0" max="1" step="0.05" value="1" oninput="changeVolume()">
</section>

<section class="card">
<h2>4. टेक्स्ट और सबटाइटल</h2>
<label>वीडियो पर टेक्स्ट लिखें</label>
<textarea id="textInput" placeholder="यहाँ अपना टेक्स्ट या सबटाइटल लिखें..." oninput="updateText()"></textarea>
<label>टेक्स्ट का आकार</label>
<input id="textSize" type="range" min="16" max="52" value="28" oninput="updateText()">
</section>

<section class="card">
<h2>5. वीडियो फिल्टर</h2>
<label>फिल्टर चुनें</label>
<select id="filter" onchange="applyFilter()">
<option value="none">Original</option>
<option value="grayscale(1)">Black & White</option>
<option value="sepia(1)">Sepia</option>
<option value="brightness(1.3)">Bright</option>
<option value="contrast(1.4)">High Contrast</option>
<option value="saturate(1.8)">Color Boost</option>
</select>
</section>

<section class="card">
<h2>6. वीडियो एक्सपोर्ट</h2>
<label>वीडियो क्वालिटी</label>
<select id="quality">
<option value="1280">720p HD</option>
<option value="1920" selected>1080p Full HD</option>
<option value="3840">4K Ultra HD</option>
</select>
<button onclick="exportVideo()">⬇ Export Video</button>
<a id="download" hidden style="color:#55bbff;display:block;margin-top:12px">वीडियो डाउनलोड करें</a>
<small>एक्सपोर्ट WebM फॉर्मेट में होगा। मोबाइल और ब्राउज़र की क्षमता पर निर्भर है।</small>
</section>

<section class="card">
<h2>7. Habib AI Story Generator</h2>

<label>कहानी का नाम या विषय लिखें</label>
<textarea id="storyPrompt" placeholder="Diamond Girl की जादुई कहानी..."></textarea>

<label>कहानी की भाषा</label>
<select id="storyLanguage">
<option value="Hindi">हिंदी</option>
<option value="English">English</option>
</select>

<label>कहानी की अवधि</label>
<select id="storyDuration">
<option value="1">1 मिनट</option>
<option value="3">3 मिनट</option>
<option value="5" selected>5 मिनट</option>
</select>

<button id="storyButton" onclick="generateStory()">✨ AI कहानी बनाओ</button>

<div class="status" id="aiStatus">अपना विषय लिखकर AI कहानी बनाएं।</div>
<div id="storyResult"></div>
<button class="secondary" onclick="copyStory()">कहानी कॉपी करें</button>
</section>

<section class="card">
<h2>8. अन्य AI फीचर्स</h2>
<div class="tools">
<button onclick="comingSoon('AI Video Generator')">AI Video Generator</button>
<button onclick="comingSoon('AI Auto Captions')">AI Auto Captions</button>
<button onclick="comingSoon('AI Effects')">AI Effects</button>
<button onclick="comingSoon('AI Voice / Lip Sync')">AI Voice / Lip Sync</button>
</div>
<div class="status" id="otherAIStatus">ये फीचर्स अगले चरण में जोड़े जाएंगे।</div>
</section>

</main>

<script>
const video=document.getElementById('video');
const fileInput=document.getElementById('videoFile');
const statusBox=document.getElementById('status');
let videoURL=null;

function message(t){
statusBox.textContent=t;
}

function formatTime(s){
if(!Number.isFinite(s))return "0:00";
return Math.floor(s/60)+":"+String(Math.floor(s%60)).padStart(2,"0");
}

fileInput.addEventListener('change',function(){
const file=this.files[0];
if(!file)return;

if(videoURL)URL.revokeObjectURL(videoURL);

videoURL=URL.createObjectURL(file);
video.src=videoURL;
video.hidden=false;
document.getElementById('placeholder').hidden=true;
video.load();
message("वीडियो लोड हो रहा है...");
});

video.addEventListener('loadedmetadata',()=>{
document.getElementById('duration').textContent=formatTime(video.duration);
document.getElementById('trimStart').value=0;
document.getElementById('trimEnd').value=video.duration.toFixed(1);
document.getElementById('seek').max=video.duration;
message("वीडियो तैयार है।");
});

video.addEventListener('timeupdate',()=>{
document.getElementById('current').textContent=formatTime(video.currentTime);
document.getElementById('seek').value=video.currentTime;
});

video.addEventListener('ended',()=>{
message("वीडियो समाप्त हुआ।");
});

document.getElementById('seek').addEventListener('input',function(){
if(video.src)video.currentTime=Number(this.value);
});

function playVideo(){
if(!video.src)return message("पहले वीडियो अपलोड करें।");
const end=Number(document.getElementById('trimEnd').value);
if(video.currentTime>=end){
video.currentTime=Number(document.getElementById('trimStart').value)||0;
}
video.play();
}

function pauseVideo(){
video.pause();
}

function changeSpeed(){
video.playbackRate=Number(document.getElementById('speed').value);
}

function changeVolume(){
video.volume=Number(document.getElementById('volume').value);
}

function previewTrim(){
if(!video.src)return message("पहले वीडियो अपलोड करें।");

const start=Number(document.getElementById('trimStart').value);
const end=Number(document.getElementById('trimEnd').value);

if(start<0||end>video.duration||start>=end)
return message("Trim समय सही डालें।");

video.currentTime=start;
video.play();
message("Trim Preview शुरू हुआ।");
}

function updateText(){
const overlay=document.getElementById('overlay');
overlay.textContent=document.getElementById('textInput').value;
overlay.style.fontSize=document.getElementById('textSize').value+"px";
}

function applyFilter(){
video.style.filter=document.getElementById('filter').value;
}

function comingSoon(name){
document.getElementById('otherAIStatus').textContent=
name+" अभी कनेक्ट नहीं है। इसे अगले चरण में जोड़ेंगे।";
}

async function generateStory(){
const prompt=document.getElementById('storyPrompt').value.trim();
const language=document.getElementById('storyLanguage').value;
const duration=document.getElementById('storyDuration').value;
const aiStatus=document.getElementById('aiStatus');
const result=document.getElementById('storyResult');
const btn=document.getElementById('storyButton');

if(!prompt){
aiStatus.textContent="पहले कहानी का विषय लिखें।";
return;
}

btn.disabled=true;
aiStatus.textContent="AI कहानी बना रहा है। कृपया इंतजार करें...";
result.textContent="";

try{
const response=await fetch("https://habib-ai-server.onrender.com/generate",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({
prompt:prompt,
topic:prompt,
language:language,
duration:duration
})
});

const data=await response.json();

if(!response.ok||!data.success){
throw new Error(data.message||"AI सर्वर से जवाब नहीं मिला।");
}

const story=data.story||data.text;

if(!story){
throw new Error("सर्वर से कहानी खाली मिली।");
}

result.textContent=story;
aiStatus.textContent="कहानी तैयार है!";
}catch(error){
aiStatus.textContent="AI Error: "+error.message;
}finally{
btn.disabled=false;
}
}

async function copyStory(){
const story=document.getElementById('storyResult').textContent;

if(!story){
document.getElementById('aiStatus').textContent="पहले कहानी बनाएं।";
return;
}

try{
await navigator.clipboard.writeText(story);
document.getElementById('aiStatus').textContent="कहानी कॉपी हो गई!";
}catch(error){
document.getElementById('aiStatus').textContent="कॉपी नहीं हुई। कहानी को दबाकर कॉपी करें।";
}
}

async function exportVideo(){
if(!video.src)return message("पहले वीडियो अपलोड करें।");

if(!window.MediaRecorder||!HTMLCanvasElement.prototype.captureStream)
return message("आपका ब्राउज़र वीडियो एक्सपोर्ट सपोर्ट नहीं करता।");

const start=Number(document.getElementById('trimStart').value);
const end=Number(document.getElementById('trimEnd').value);

if(start<0||end>video.duration||start>=end)
return message("Trim समय सही डालें।");

const oldTime=video.currentTime;
const oldRate=video.playbackRate;
const quality=Number(document.getElementById('quality').value);
const ratio=video.videoWidth/video.videoHeight||16/9;
const width=Math.min(quality,video.videoWidth||quality);
const height=Math.round(width/ratio);

const canvas=document.createElement('canvas');
canvas.width=width;
canvas.height=height;

const ctx=canvas.getContext('2d');
const stream=canvas.captureStream(30);

let originalStream=null;

try{
if(video.captureStream)originalStream=video.captureStream();
else if(video.mozCaptureStream)originalStream=video.mozCaptureStream();

if(originalStream){
originalStream.getAudioTracks().forEach(track=>stream.addTrack(track));
}
}catch(e){}

let mime="video/webm;codecs=vp9";

if(!MediaRecorder.isTypeSupported(mime))mime="video/webm";

if(!MediaRecorder.isTypeSupported(mime))
return message("इस ब्राउज़र में WebM एक्सपोर्ट उपलब्ध नहीं है।");

const recorder=new MediaRecorder(stream,{mimeType:mime});
const chunks=[];

recorder.ondataavailable=e=>{
if(e.data.size)chunks.push(e.data);
};

recorder.onstop=()=>{
const blob=new Blob(chunks,{type:"video/webm"});
const url=URL.createObjectURL(blob);
const link=document.getElementById('download');

link.href=url;
link.download="Habib-AI-Video.webm";
link.hidden=false;
link.textContent="⬇ आपका वीडियो डाउनलोड करें";

message("एक्सपोर्ट पूरा हुआ! डाउनलोड लिंक दबाएँ।");

stream.getTracks().forEach(t=>t.stop());

if(originalStream){
originalStream.getTracks().forEach(t=>t.stop());
}

video.pause();
video.playbackRate=oldRate;
video.currentTime=oldTime;
};

function drawFrame(){
if(video.paused||video.ended)return;

ctx.filter=document.getElementById('filter').value;
ctx.drawImage(video,0,0,width,height);
ctx.filter="none";

const text=document.getElementById('textInput').value;

if(text){
const size=Number(document.getElementById('textSize').value)*
width/Math.max(320,video.clientWidth);

ctx.font="bold "+size+"px Arial";
ctx.textAlign="center";
ctx.textBaseline="bottom";
ctx.lineWidth=3;
ctx.strokeStyle="black";
ctx.fillStyle="white";
ctx.strokeText(text,width/2,height*.88,width*.9);
ctx.fillText(text,width/2,height*.88,width*.9);
}

if(video.currentTime>=end){
video.pause();
if(recorder.state==="recording")recorder.stop();
return;
}

requestAnimationFrame(drawFrame);
}

try{
video.pause();
video.currentTime=start;

await new Promise(resolve=>{
video.addEventListener('seeked',resolve,{once:true});
});

video.playbackRate=oldRate;
recorder.start();

await video.play();

message("वीडियो एक्सपोर्ट हो रहा है। कृपया पेज खुला रखें...");
requestAnimationFrame(drawFrame);

}catch(err){
message("एक्सपोर्ट नहीं हो पाया: "+err.message);
if(recorder.state==="recording")recorder.stop();
}
}
</script>

</body>
</html>
