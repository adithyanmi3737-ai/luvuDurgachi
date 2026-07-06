
const questions=[
{q:'Which is my favourite colour?',o:['Blue','Black','Orange','Green'],c:[2]},
{q:'Where was our first kiss?',o:['Classroom','School Sports Room','Playground','Library'],c:[1]},
{q:'When is my birthday?',o:['6th December','6th November','16th December','26th December'],c:[0]},
{q:'Do you miss me?',o:['Yes ❤️','Of course ❤️','Always ❤️','Every day ❤️'],c:[0,1,2,3]},
{q:'Will you marry me someday?',o:['Yes 💖','Yes 🩷','Yes ❤️','Definitely Yes 💍'],c:[0,1,2,3]}
];

let i=0,h=0;

function checkPassword(){
  if(document.getElementById('password').value.trim()==='11072023'){
    document.getElementById('password-screen').classList.add('hidden');
    document.getElementById('quiz-screen').classList.remove('hidden');
    loadQ();
  }else{
    document.getElementById('msg').innerText='Wrong password 💖';
  }
}

function loadQ(){
  document.getElementById('progress').innerText=`Memory ${i+1}/5`;
  document.getElementById('question').innerText=questions[i].q;
  const box=document.getElementById('options');
  box.innerHTML='';
  questions[i].o.forEach((t,n)=>{
    const b=document.createElement('button');
    b.textContent=t;
    b.onclick=()=>ans(n);
    box.appendChild(b);
  });
}

function sparkle(){
  const s=document.createElement('div');
  s.className='spark';
  s.textContent='💖';
  s.style.left=Math.random()*80+10+'%';
  s.style.top=Math.random()*70+10+'%';
  document.body.appendChild(s);
  setTimeout(()=>s.remove(),800);
}


function ans(n){
  const correct = questions[i].c.includes(n);

  if(correct){
    h++;
    document.getElementById('meter').textContent='❤️'.repeat(h)+'♡'.repeat(5-h);
    for(let x=0;x<6;x++) setTimeout(sparkle,x*120);
    setTimeout(nextQuestion, 500);
  } else {
    alert('❌ Oops! Try again, Durgachi ❤️');
  }
}

function nextQuestion(){
  i++;
  if(i<questions.length){
    loadQ();
  } else {
    document.getElementById('quiz-screen').classList.add('hidden');
    document.getElementById('cake-screen').classList.remove('hidden');
  }
}


function startGame(){
  document.getElementById('intro-screen').classList.add('hidden');
  document.getElementById('password-screen').classList.remove('hidden');
}

// Falling hearts
setInterval(()=>{
  const h=document.createElement('div');
  h.className='fall';
  h.textContent=Math.random()>0.5?'💖':'💕';
  h.style.left=Math.random()*100+'vw';
  h.style.animationDuration=(5+Math.random()*5)+'s';
  document.querySelector('.falling-hearts').appendChild(h);
  setTimeout(()=>h.remove(),10000);
},700);

// Typewriter effect on final message
const oldAns = ans;
ans = function(n){
  oldAns(n);
  const final=document.getElementById('final-screen');
  if(!final.classList.contains('hidden')){
      setTimeout(typeMessage,300);
  }
}

function typeMessage(){
  const el=document.getElementById('love-message');
  if(!el || el.dataset.done) return;
  const original = el.innerHTML;
  el.dataset.done='1';
  el.innerHTML='';
  let i=0;
  const timer=setInterval(()=>{
    el.innerHTML = original.slice(0,i++);
    if(i>original.length) clearInterval(timer);
  },12);
}


function cutCake(){
  document.getElementById('cake').textContent='🍰';
  document.getElementById('cutBtn').style.display='none';
  document.getElementById('cakeMessage').classList.remove('hidden');
}

function showFinalMessage(){
  document.getElementById('cake-screen').classList.add('hidden');
  document.getElementById('letter-screen').classList.remove('hidden');
  setTimeout(typeMessage,300);
}


function openLetter(){
  document.getElementById('letter-screen').classList.add('hidden');
  document.getElementById('final-screen').classList.remove('hidden');
  setTimeout(typeMessage,300);
}

// Countdown to July 11
function updateCountdown(){
  const target = new Date('2026-07-11T00:00:00');
  const now = new Date();
  const diff = target - now;
  const el = document.getElementById('countdown');
  if(!el) return;

  if(diff <= 0){
    el.textContent = '🎉 Happy Anniversary Day! ❤️';
    return;
  }

  const days = Math.floor(diff / (1000*60*60*24));
  const hours = Math.floor((diff / (1000*60*60)) % 24);
  const mins = Math.floor((diff / (1000*60)) % 60);

  el.textContent = `⏳ ${days}d ${hours}h ${mins}m until July 11 ❤️`;
}

setInterval(updateCountdown,1000);
window.addEventListener('load', updateCountdown);





function openWishScreen(){
  document.getElementById('final-screen').classList.add('hidden');
  document.getElementById('wish-screen').classList.remove('hidden');

  setTimeout(() => {
    document.getElementById('wishLoading').style.display = 'none';
    document.getElementById('wishResult').classList.remove('hidden');
  }, 4000);
}
