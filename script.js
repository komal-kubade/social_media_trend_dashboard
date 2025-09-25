// DOM elements
const searchBtn = document.getElementById('searchBtn');
const mentionsEl = document.getElementById('mentions');
const likesEl = document.getElementById('likes');
const sharesEl = document.getElementById('shares');
const keywordInput = document.getElementById('keyword');
const tabButtons = document.querySelectorAll('.tab-btn');

const trendCanvas = document.getElementById('trendChart');
const sentimentCanvas = document.getElementById('sentimentChart');
const linkedinCanvas = document.getElementById('linkedinChart');

const customCursor = document.getElementById('customCursor');

let currentPlatform = 'twitter';
let liveInterval;

// Initialize charts
const trendChart = new Chart(trendCanvas.getContext('2d'), {
  type: 'line',
  data: {
    labels: ["Day 1","Day 2","Day 3","Day 4","Day 5","Day 6","Day 7"],
    datasets: [
      { label: "Mentions", data: [], borderColor: "#ff6b6b", fill: false, tension:0.4 },
      { label: "Likes", data: [], borderColor: "#1dd1a1", fill: false, tension:0.4 },
      { label: "Shares", data: [], borderColor: "#54a0ff", fill: false, tension:0.4 }
    ]
  },
  options: {
    responsive: true,
    plugins: { legend: { position: 'top', labels: { color: '#fff' } } },
    scales: { y: { ticks: { color: '#fff' } }, x: { ticks: { color: '#fff' } } }
  }
});

const sentimentChart = new Chart(sentimentCanvas.getContext('2d'), {
  type: 'pie',
  data: {
    labels: ["Positive", "Neutral", "Negative"],
    datasets: [{ data: [0,0,0], backgroundColor: ["#1dd1a1","#feca57","#ff6b6b"] }]
  },
  options: {
    responsive: true,
    plugins: { legend: { position: 'top', labels: { color: '#fff' } } }
  }
});

const linkedinChart = new Chart(linkedinCanvas.getContext('2d'), {
  type: 'bar',
  data: {
    labels: ["Mentions","Likes","Shares"],
    datasets: [{ label:"LinkedIn Metrics", data:[0,0,0], backgroundColor:["#1e90ff","#00ced1","#ff8c00"] }]
  },
  options: {
    responsive: true,
    plugins:{ legend:{ display:false } },
    scales: { y:{ beginAtZero:true, ticks:{ color:'#fff' } }, x:{ ticks:{ color:'#fff' } } }
  }
});

// Helpers
const generateRandomData = (size=7) => Array.from({length:size},()=>Math.floor(Math.random()*100));
const generateRandomSentiment = () => [Math.floor(Math.random()*60+20), Math.floor(Math.random()*30+10), Math.floor(Math.random()*30+10)];
const generateRandomLinkedIn = () => [Math.floor(Math.random()*100), Math.floor(Math.random()*150), Math.floor(Math.random()*80)];

// Fetch trends
function fetchTrends(){
  if(currentPlatform==='twitter'){
    trendCanvas.style.display="block";
    sentimentCanvas.style.display="none";
    linkedinCanvas.style.display="none";

    const mentions=generateRandomData(), likes=generateRandomData(), shares=generateRandomData();
    mentionsEl.textContent=mentions.reduce((a,b)=>a+b,0);
    likesEl.textContent=likes.reduce((a,b)=>a+b,0);
    sharesEl.textContent=shares.reduce((a,b)=>a+b,0);

    trendChart.data.datasets[0].data=mentions;
    trendChart.data.datasets[1].data=likes;
    trendChart.data.datasets[2].data=shares;
    trendChart.update();
  }

  if(currentPlatform==='instagram'){
    trendCanvas.style.display="none";
    sentimentCanvas.style.display="block";
    linkedinCanvas.style.display="none";

    const data = generateRandomSentiment();
    mentionsEl.textContent=data[0];
    likesEl.textContent=data[1];
    sharesEl.textContent=data[2];

    sentimentChart.data.datasets[0].data = data;
    sentimentChart.update();
  }

  if(currentPlatform==='linkedin'){
    trendCanvas.style.display="none";
    sentimentCanvas.style.display="none";
    linkedinCanvas.style.display="block";

    const data = generateRandomLinkedIn();
    mentionsEl.textContent=data[0];
    likesEl.textContent=data[1];
    sharesEl.textContent=data[2];

    linkedinChart.data.datasets[0].data = data;
    linkedinChart.update();
  }
}

// Event listeners
searchBtn.addEventListener('click',()=>{ fetchTrends(); startLiveUpdates(); });
keywordInput.addEventListener('keypress', e=>{ if(e.key==='Enter'){ fetchTrends(); startLiveUpdates(); } });
tabButtons.forEach(btn=>btn.addEventListener('click', ()=>{
  tabButtons.forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  currentPlatform=btn.dataset.platform;
  fetchTrends();
}));

// Auto update charts every 3s
function startLiveUpdates(){ clearInterval(liveInterval); liveInterval=setInterval(()=>fetchTrends(),3000); }
fetchTrends();
startLiveUpdates();
// Particle background
const canvas = document.getElementById('bgCanvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

// Particle class
class Particle {
  constructor(){
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.radius = Math.random() * 2 + 1;
    this.vx = (Math.random() - 0.5) * 0.5;
    this.vy = (Math.random() - 0.5) * 0.5;
    this.color = 'rgba(255,255,255,'+ (Math.random()*0.5 + 0.2) +')';
  }

  draw(){
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI*2);
    ctx.fillStyle = this.color;
    ctx.fill();
  }

  update(){
    this.x += this.vx;
    this.y += this.vy;

    // Bounce off edges
    if(this.x < 0 || this.x > canvas.width) this.vx *= -1;
    if(this.y < 0 || this.y > canvas.height) this.vy *= -1;

    this.draw();
  }
}

// Create particles
const particlesArray = [];
const particleCount = 150;

for(let i=0; i<particleCount; i++){
  particlesArray.push(new Particle());
}

// Connect particles
function connectParticles(){
  for(let a=0; a<particlesArray.length; a++){
    for(let b=a; b<particlesArray.length; b++){
      let dx = particlesArray[a].x - particlesArray[b].x;
      let dy = particlesArray[a].y - particlesArray[b].y;
      let distance = Math.sqrt(dx*dx + dy*dy);
      if(distance < 100){
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(255,255,255,'+(1-distance/100)*0.2+')';
        ctx.lineWidth = 1;
        ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
        ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
        ctx.stroke();
      }
    }
  }
}

// Animate particles
function animateParticles(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  particlesArray.forEach(p => p.update());
  connectParticles();
  requestAnimationFrame(animateParticles);
}
animateParticles();


// Reactive cursor
let mouseX=0, mouseY=0, cursorX=0, cursorY=0;
const speed=0.2;

document.addEventListener('mousemove', e=>{ mouseX=e.clientX; mouseY=e.clientY; });

function animateCursor(){
  cursorX += (mouseX - cursorX) * speed;
  cursorY += (mouseY - cursorY) * speed;
  customCursor.style.left = cursorX + "px";
  customCursor.style.top = cursorY + "px";
  requestAnimationFrame(animateCursor);
}
animateCursor();

const hoverElements = document.querySelectorAll('button, .tab-btn, .card, input');
hoverElements.forEach(el=>{
  el.addEventListener('mouseenter', ()=>customCursor.classList.add('hovered'));
  el.addEventListener('mouseleave', ()=>customCursor.classList.remove('hovered'));
});
