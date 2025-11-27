const wheel = document.getElementById("wheel");
const spinBtn = document.getElementById("spinBtn");
const shareBtn = document.getElementById("shareBtn");
const popup = document.getElementById("popup");
const fortuneText = document.getElementById("fortuneText");
const closePopup = document.getElementById("closePopup");
const fxCanvas = document.getElementById("fxCanvas");
const fxCtx = fxCanvas.getContext("2d");

fxCanvas.width = window.innerWidth;
fxCanvas.height = window.innerHeight;
window.addEventListener('resize', ()=>{fxCanvas.width=window.innerWidth; fxCanvas.height=window.innerHeight;});

const fortunes = [
  "Днес си шансът, който чакаш — използвай го.",
  "Започни с малко, но започни — движението води до успех.",
  "Усмивката ти е твоят талисман — носи го смело.",
  "Една добра мисъл променя целия ден — избери си я ти.",
  "Ти можеш повече, отколкото допускаш — докажи си го.",
  "Ако нещо те плаши, значи си на правилния път.",
  "Твоят ден е толкова добър, колкото е настроението ти.",
  "Малките победи водят до големите — започни с една днес.",
  "Чудесата се случват тихо — просто ги забележи.",
  "Всичко, което ти трябва днес, вече е в теб.",
  "Някой скоро ще те изненада с внимание.",
  "Следващата седмица носи хубава емоция.",
  "Усмихни се — някой мисли за теб повече, отколкото предполагаш.",
  "Очаквай прекрасно съобщение от специален човек.",
  "Ще чуеш комплимент, който ще помниш.",
  "Готов си за нещо хубаво в личен план.",
  "Прегръдки и топлина идват към теб.",
  "Нова приятелска връзка ще те зареди.",
  "Чака те приятно запознанство.",
  "Ще получиш искрена благодарност, която ще стопли деня ти.",
  "Очаква те малка финансова печалба.",
  "Добра новина в работата е на път.",
  "Получаваш шанс да постигнеш нещо голямо.",
  "Проект, който чакаш, ще тръгне добре.",
  "Очаквай по-добра оферта или предложение.",
  "Пари ще дойдат от място, за което не мислиш.",
  "Успехи в работа – ще бъдат забелязани.",
  "Ново начало носи стабилност.",
  "Печелиш важен разговор или договорка.",
  "Късметът в работата е с теб – действай смело.",
  "Ще работиш умно, а не усилено.",
  "Ще намериш нещо, което търсиш от три дни.",
  "Някой ще каже „Благодаря!“, без да има причина.",
  "Очаква те нещо велико! Ако не стане, престори се, че е чудо.",
  "Твоят късмет: Ще изглеждаш така, сякаш знаеш какво правиш.",
  "Ще избегнеш проблем, без дори да разбереш, че е имало такъв.",
  "Ще научиш нещо ново.",
  "Енергията ти днес ще е стабилна. Не прекалено висока. Не прекалено ниска. Просто съществува.",
  "Ще получиш повишение.",
  "Нещо малко ще ти оправи деня. Ако още не е станало — провери джобовете, може да има шоколад."
];

let remaining = [...fortunes];
function shuffle(array){for(let i=array.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[array[i],array[j]]=[array[j],array[i]];}}
function getUnique(){if(remaining.length===0) remaining=[...fortunes]; shuffle(remaining); return remaining.pop();}

let spinning = false;
let currentDeg = 0;

spinBtn.onclick = () => {
  if(spinning) return;
  spinning = true;

  const chosenText = getUnique();
  const chosenIndex = fortunes.indexOf(chosenText);
  const anglePer = 360 / fortunes.length;
  const sectorCenter = chosenIndex * anglePer + anglePer/2;
  const targetDeg = 360*5 + (270 - sectorCenter);

  wheel.style.transition = "transform 4s cubic-bezier(.1,.7,.1,1)";
  currentDeg += targetDeg;
  wheel.style.transform = `rotate(${currentDeg}deg)`;

  wheel.addEventListener("transitionend", function handler(){
    wheel.style.transition = "none";
    spinning=false;
    showPopup(chosenText);
    wheel.removeEventListener("transitionend", handler);
  });
};

function showPopup(text){
  fortuneText.textContent = text;
  popup.style.display = "flex";
  launchFireworks();
}

closePopup.onclick = ()=>{popup.style.display="none";}
shareBtn.onclick = ()=>{
  const url = encodeURIComponent(window.location.href);
  window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`,"_blank");
};

// фойерверки + sparkle
function launchFireworks(){
  const particles=[];
  const count=250;
  for(let i=0;i<count;i++){
    const angle=Math.random()*2*Math.PI;
    const speed=Math.random()*7+2;
    particles.push({
      x:window.innerWidth/2, y:window.innerHeight/2,
      vx:Math.cos(angle)*speed, vy:Math.sin(angle)*speed,
      life:1, decay:0.02, r:2+Math.random()*3, 
      c:`hsl(${Math.random()*360},100%,70%)`
    });
  }

  function animate(){
    fxCtx.clearRect(0,0,fxCanvas.width,fxCanvas.height);
    particles.forEach(p=>{
      p.x+=p.vx; p.y+=p.vy; p.life-=p.decay;
      fxCtx.globalAlpha=p.life;
      fxCtx.beginPath();
      fxCtx.fillStyle=p.c;
      fxCtx.arc(p.x,p.y,p.r*1.8,0,Math.PI*2);
      fxCtx.shadowBlur=10;
      fxCtx.shadowColor=p.c;
      fxCtx.fill();
    });
    if(particles.some(p=>p.life>0)) requestAnimationFrame(animate);
    else fxCtx.clearRect(0,0,fxCanvas.width,fxCanvas.height);
  }
  animate();
}
