const $=id=>document.getElementById(id);let start=performance.now();function load(now){let p=Math.min(100,Math.floor((now-start)/30));$('bar').style.width=p+'%';$('percent').textContent=p+'%';if(p<100)requestAnimationFrame(load);else setTimeout(()=>{$('loader').hidden=true;$('welcome').hidden=false;$('gift').focus({preventScroll:true})},450)}requestAnimationFrame(load);
let opening=false;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;$('gift').onclick=()=>{if(opening)return;opening=true;$('gift').classList.add('open','surprise');const giftRect=$('gift').getBoundingClientRect();burst(giftRect.left+giftRect.width/2,giftRect.top+giftRect.height*.45);setTimeout(()=>{$('welcome').hidden=true;$('celebration').hidden=false;window.scrollTo(0,0);if('IntersectionObserver'in window&&!reduced){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('pending');observer.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>{el.classList.add('pending');observer.observe(el)})}},reduced?0:950)};
$('cake').onclick=()=>{if($('cake').classList.contains('out'))return;$('cake').classList.add('out');$('wish').textContent='¡Que todos tus deseos se hagan realidad, Alaia! ♡';burst()};$('again').onclick=()=>location.reload();
let frame;function burst(originX=innerWidth/2,originY=innerHeight*.58){if(reduced)return;cancelAnimationFrame(frame);const c=$('confetti'),ctx=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;const colors=['#ff80ad','#ffcf62','#85d9f7','#d0a2ff','#fff'];let pieces=Array.from({length:180},()=>({x:originX+(Math.random()-.5)*36,y:originY+(Math.random()-.5)*24,vx:(Math.random()-.5)*9,vy:-4-Math.random()*8,gravity:.12+Math.random()*.08,s:4+Math.random()*7,r:Math.random()*6,color:colors[Math.floor(Math.random()*colors.length)]}));let t=performance.now();function draw(now){ctx.clearRect(0,0,c.width,c.height);for(const p of pieces){p.x+=p.vx;p.y+=p.vy;p.vy+=p.gravity;p.vx*=.992;p.r+=.06;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.r);ctx.fillStyle=p.color;ctx.fillRect(-p.s/2,-p.s/2,p.s,p.s*.6);ctx.restore()}if(now-t<6500)frame=requestAnimationFrame(draw);else ctx.clearRect(0,0,c.width,c.height)}frame=requestAnimationFrame(draw)}

// Cada recuerdo puede tener su propia foto, frase y nota de cumpleaños.
const memories=[
 {image:'Alaia-1.jpeg',alt:'Alaia con gorrito rosa, sentada en la cama',caption:'Dulzura en cada mirada',note:'Alaia, desde tus primeros días llenas todo de ternura. Que la vida siempre te regale cariño y sonrisas.'},
 {image:'Alaia-2.jpeg',alt:'Alaia con vestido blanco de flores azules',caption:'Pequeña flor de nuestro jardín',note:'Con tu vestido de flores iluminas cualquier lugar. Sigue creciendo feliz, curiosa y rodeada de amor.'},
 {image:'Alaia-3.jpeg',alt:'Alaia sonriendo con un vestido claro',caption:'Una sonrisa llena de magia',note:'Tu ternura hace especiales los momentos sencillos. Ojalá cada día te traiga juegos, cariño y nuevas aventuras.'},
 {image:'Alaia-4.jpeg',alt:'Alaia con abrigo rosa sentada en una silla',caption:'Nuestra alegría en rosa',note:'Tu energía y alegría contagian a todos. Nunca dejes de bailar, jugar y llenar la casa de risas.'},
 {image:'Alaia-5.jpeg',alt:'Alaia mandando un beso con vestido rojo',caption:'Un besito para la cumpleañera',note:'Te mandamos un beso enorme y un abrazo que dure todo el día. Que tus sueños más bonitos se hagan realidad.'},
 {image:'Alaia-6.jpeg',alt:'Alaia jugando en el parque',caption:'Aventuras para recordar',note:'Que siempre tengas espacios para jugar, explorar y descubrir el mundo. Estamos felices de acompañarte en cada aventura.'}
];
let memoryIndex=0;
const memoryCard=$('memoryCard'),memoryInner=$('memoryCardInner'),memoryPrev=$('memoryPrev'),memoryNext=$('memoryNext'),memoryPagination=$('memoryPagination');
function showMemory(index){
 memoryIndex=(index+memories.length)%memories.length;
 const item=memories[memoryIndex];
 memoryCard.classList.remove('is-flipped');
 memoryCard.setAttribute('aria-pressed','false');
 memoryCard.setAttribute('aria-label',`Voltear foto ${memoryIndex+1}: ${item.caption}`);
 memoryInner.replaceChildren();
 const front=document.createElement('span');front.className='memory-face memory-front';
 const image=document.createElement('img');image.src=item.image;image.alt=item.alt;
 const figureCaption=document.createElement('span');figureCaption.className='memory-front-caption';
 const person=document.createElement('strong');person.textContent='Alaia \u2661';const captionText=document.createElement('span');captionText.textContent=item.caption;figureCaption.append(person,captionText);
 front.append(image,figureCaption);
 const back=document.createElement('span');back.className='memory-face memory-back';
 const heart=document.createElement('span');heart.className='memory-note-heart';heart.textContent='\u2661';
 const title=document.createElement('h3');title.textContent='Una nota para ti';
 const note=document.createElement('p');note.textContent=item.note;
 back.append(heart,title,note);memoryInner.append(front,back);
 memoryPrev.disabled=memories.length<2;memoryNext.disabled=memories.length<2;
 memoryPagination.replaceChildren();
 memories.forEach((memory,i)=>{const dot=document.createElement('button');dot.type='button';dot.className='memory-dot';dot.setAttribute('aria-label',`Ver foto ${i+1}`);dot.setAttribute('aria-current',String(i===memoryIndex));dot.onclick=()=>showMemory(i);memoryPagination.append(dot)});
}
memoryCard.onclick=()=>{const flipped=memoryCard.classList.toggle('is-flipped');memoryCard.setAttribute('aria-pressed',String(flipped));memoryCard.setAttribute('aria-label',flipped?'Volver a la foto':'Voltear foto '+(memoryIndex+1)+': '+memories[memoryIndex].caption)};
memoryPrev.onclick=()=>showMemory(memoryIndex-1);memoryNext.onclick=()=>showMemory(memoryIndex+1);
showMemory(0);

const soundToggle=$('soundToggle'),musicPlayer=$('musicPlayer');
soundToggle.onclick=()=>{
 const playing=soundToggle.getAttribute('aria-pressed')==='true';
 if(playing){musicPlayer.src='about:blank';soundToggle.setAttribute('aria-pressed','false');soundToggle.textContent='♫ Sonido';soundToggle.setAttribute('aria-label','Activar música');return}
 musicPlayer.src='https://www.youtube-nocookie.com/embed/zoLJ6sa_oNE?autoplay=1&playsinline=1';
 soundToggle.setAttribute('aria-pressed','true');soundToggle.textContent='♫ Pausar sonido';soundToggle.setAttribute('aria-label','Pausar música');
};
