/* PERSONALIZA AQUÍ: cambia esta fecha por el día en que comenzó su relación.
   Formato: new Date("AAAA-MM-DDT00:00:00") */
const RELATIONSHIP_START = new Date("2026-07-25T00:00:00");

const loveLetter = `Quiero aprovechar esta Navidad para recordarte algo que quizá no te digo tantas veces como debería: eres una persona increíblemente importante para mí. Desde que llegaste a mi vida, muchas cosas tienen un brillo distinto. No porque todos los días sean perfectos, sino porque saber que estás ahí hace que incluso los días más sencillos tengan algo especial.

Me haces feliz de maneras que a veces no sé explicar. Me basta recordar una conversación, una sonrisa, una ocurrencia tuya o cualquiera de esos pequeños momentos que quizá parecen normales, pero que para mí se quedan guardados como tesoros. Valoro cada instante que compartimos, cada palabra, cada risa y también cada oportunidad que tenemos de aprender a entendernos mejor.

En esta Navidad podría hablarte de luces, regalos y deseos, pero mi regalo favorito no cabe en una caja: es tenerte en mi vida. Gracias por ser tú, por tu forma de mirar el mundo y por todo lo bonito que despiertas en mí. Quiero seguir creando recuerdos contigo, celebrar tus alegrías, acompañarte cuando algo se haga difícil y encontrar nuevas razones para sonreír a tu lado.

No quiero que pienses que mi cariño depende de una fecha, de una celebración o de un momento perfecto. Te quiero en los días festivos y en los días comunes; cuando todo sale bien y cuando toca respirar profundo y volver a intentarlo. Quiero demostrarte mi amor con paciencia, respeto, detalles y acciones, no solamente con palabras bonitas.

Ojalá nos esperen muchísimas Navidades, aventuras, abrazos y sueños compartidos. No sé exactamente qué nos traerá el futuro, pero sí sé que me hace ilusión seguir construyendo esta historia contigo, paso a paso y con el corazón sincero.

Gracias por existir y por permitirme compartir una parte de tu camino. Nunca olvides lo especial que eres para mí. Te mereces todo lo bonito que la vida pueda darte. Feliz Navidad, mi amor. ❤️`;

const reasons = [
"Porque tu sonrisa puede cambiar por completo mi día.","Porque contigo hasta el silencio se siente bonito.","Porque admiro la persona que eres.","Porque haces especiales los momentos sencillos.","Porque tu forma de reír se me queda en la memoria.",
"Porque me encanta descubrir cosas nuevas de ti.","Porque puedo ser yo mismo cuando estoy contigo.","Porque tu felicidad también me importa muchísimo.","Porque tienes una manera única de ver el mundo.","Porque me inspiras a ser una mejor persona.",
"Porque cada conversación contigo vale la pena.","Porque me gusta escucharte hablar de lo que amas.","Porque tus pequeños detalles significan mucho.","Porque haces que la distancia parezca más pequeña.","Porque me encanta imaginar planes a tu lado.",
"Porque eres mi pensamiento bonito de muchos días.","Porque contigo quiero crear recuerdos inolvidables.","Porque valoro tu confianza.","Porque tu compañía me da tranquilidad.","Porque me gusta aprender cómo hacerte feliz.",
"Porque tienes una luz que no se parece a ninguna otra.","Porque eres mucho más de lo que imaginas.","Porque me encanta cuando compartimos una tontería.","Porque puedo encontrar alegría en un simple mensaje tuyo.","Porque tu manera de ser es irrepetible.",
"Porque me enseñas a mirar las cosas desde otro lugar.","Porque me gusta celebrar tus logros.","Porque quiero estar presente en tus nuevos comienzos.","Porque tus abrazos son mi lugar favorito.","Porque haces que espere con ilusión el mañana.",
"Porque cada recuerdo contigo tiene un valor especial.","Porque me gusta cuidarte con pequeños gestos.","Porque admiro tu fuerza incluso cuando dudas de ella.","Porque mereces que te recuerden lo maravillosa que eres.","Porque me haces creer en los detalles.",
"Porque contigo quiero tener paciencia y construir.","Porque me gusta conocer tus sueños.","Porque quiero verte cumplir cada meta.","Porque tu voz puede mejorar un día complicado.","Porque haces que mi corazón sonría.",
"Porque me encanta compartir mis ocurrencias contigo.","Porque me gusta que tengamos nuestra propia historia.","Porque cada día encuentro algo nuevo que admirar.","Porque quiero aprender a quererte cada vez mejor.","Porque tu presencia deja huellas bonitas.",
"Porque me haces valorar el ahora.","Porque me gusta pensar en nuestro futuro.","Porque incluso lo cotidiano se vuelve especial contigo.","Porque eres una persona que merece cosas hermosas.","Porque me encanta tu esencia.",
"Porque quiero acompañarte en tus aventuras.","Porque tus alegrías merecen ser celebradas.","Porque me gusta recordar nuestros primeros momentos.","Porque siempre hay algo tuyo que me hace sonreír.","Porque me importa cómo te sientes.",
"Porque quiero ser alguien con quien puedas contar.","Porque me gusta compartir mis días contigo.","Porque haces que diciembre tenga un brillo extra.","Porque tu cariño es un regalo enorme.","Porque me encanta la complicidad que creamos.",
"Porque cada paso juntos puede enseñarnos algo.","Porque quiero seguir descubriendo tus mil versiones.","Porque me gusta cuando nos reímos sin motivo.","Porque tienes detalles que nunca paso por alto.","Porque me haces sentir afortunado.",
"Porque quiero cuidar lo bonito que tenemos.","Porque tus sueños también me ilusionan.","Porque me gusta imaginar nuevas fotografías juntos.","Porque contigo quiero sumar experiencias.","Porque eres una parte preciosa de mi presente.",
"Porque me recuerdas que el amor está en los detalles.","Porque quiero escucharte incluso en los días largos.","Porque me encanta tu manera de expresarte.","Porque me gusta hacerte sorpresas.","Porque deseo que siempre te sientas valorada.",
"Porque me haces querer escribirte cosas bonitas.","Porque tu bienestar me importa de verdad.","Porque quiero compartir más amaneceres y atardeceres.","Porque me encanta que seas parte de mi historia.","Porque no necesito una ocasión especial para elegirte.",
"Porque cada recuerdo merece un lugar en nuestra memoria.","Porque quiero seguir creciendo a tu lado.","Porque admiro tus pequeñas y grandes virtudes.","Porque haces que tenga ganas de dar lo mejor de mí.","Porque me gusta pensar que aún nos esperan muchas primeras veces.",
"Porque tu forma de existir hace el mundo más bonito.","Porque quiero cuidar nuestras risas.","Porque cada día contigo puede ser una nueva aventura.","Porque me gusta decirte cuánto te quiero.","Porque eres tú, y eso ya es una razón inmensa.",
"Porque agradezco haberte encontrado.","Porque quiero seguir escribiendo capítulos contigo.","Porque mi cariño por ti no necesita una fecha en el calendario.","Porque todavía tengo muchísimas cosas bonitas por vivir contigo.","Porque, entre tantas personas, mi corazón se alegra de haberte elegido."
];

const giftContent = [
["Una carta especial","Si pudiera volver a vivir todos esos momentos que me han hecho feliz contigo, los elegiría otra vez. Gracias por formar parte de mi vida y por darle un significado tan bonito a tantos días."],
["Razones para amarte","Te amo por tu sonrisa, tu esencia, tu forma de hablar, tus ocurrencias, tu ternura, tu fuerza, tus sueños y por todas esas pequeñas cosas que te hacen ser tú. Y podría seguir durante horas."],
["Un secreto","A veces me descubro sonriendo sin darme cuenta, y cuando pienso por qué, muchas veces apareces tú en mis pensamientos. Ese es mi pequeño secreto: estás en más momentos de mis días de los que imaginas."],
["Mi promesa","Prometo seguir eligiendo el diálogo, el respeto y la ternura. Prometo celebrar tus alegrías, escucharte con atención y cuidar lo que construimos. No prometo perfección; prometo intención, honestidad y ganas de hacerlo bonito."],
["Una sorpresa","Mi deseo es que nunca te falten motivos para sentirte querida. Ojalá esta pequeña página te saque una sonrisa y te recuerde que alguien preparó cada detalle pensando en ti. ❤️"]
];

const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const modal = $("#modal");
function showModal(title, message){ $("#modalTitle").textContent=title; $("#modalText").textContent=message; modal.classList.remove("hidden"); }
function closeModal(){modal.classList.add("hidden");}
$$("[data-close]").forEach(el=>el.addEventListener("click",closeModal));
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeModal();$("#photoViewer").classList.add("hidden");}});

function openGiftExperience(){
  const welcome = document.getElementById("welcome");
  const main = document.getElementById("mainContent");
  if (!welcome || !main) return;
  welcome.classList.add("leave");
  main.classList.remove("hidden");
  main.style.display = "block";
  window.scrollTo(0, 0);
  if (typeof burst === "function") burst(window.innerWidth/2, window.innerHeight/2, 90);
  window.setTimeout(() => {
    welcome.classList.add("hidden");
    welcome.style.display = "none";
    window.scrollTo(0, 0);
  }, 650);
}
window.openGiftExperience = openGiftExperience;
document.getElementById("openExperience")?.addEventListener("click", openGiftExperience);
$("#menuToggle").addEventListener("click",()=>$("#mainNav").classList.toggle("open"));
$$("nav a").forEach(a=>a.addEventListener("click",()=>$("#mainNav").classList.remove("open")));

let letterOpened=false;
$("#envelope").addEventListener("click",()=>{
  if(letterOpened)return;
  letterOpened=true;$("#envelope").classList.add("open");$("#envelopeHint").textContent="Una carta escrita con todo mi corazón.";
  setTimeout(()=>{const paper=$("#letterPaper");paper.classList.remove("hidden");typeText($("#letterText"),loveLetter,13);paper.scrollIntoView({behavior:"smooth",block:"center"});},650);
});
function typeText(el,text,speed){let i=0;el.textContent="";const timer=setInterval(()=>{el.textContent+=text.slice(i,i+3);i+=3;if(i>=text.length)clearInterval(timer);},speed);}

$$(".memory-card").forEach(card=>card.addEventListener("click",()=>{
  const img=card.querySelector("img");$("#largePhoto").src=img.src;$("#photoCaption").textContent=card.dataset.caption;$("#photoViewer").classList.remove("hidden");
}));
$("#closePhoto").addEventListener("click",()=>$("#photoViewer").classList.add("hidden"));
$("#photoViewer").addEventListener("click",e=>{if(e.target.id==="photoViewer")e.currentTarget.classList.add("hidden");});

function updateCounter(){
  const now=new Date();let start=RELATIONSHIP_START;
  if(Number.isNaN(start.getTime())||start>now){$("#months").textContent="—";$("#days").textContent="—";return;}
  let months=(now.getFullYear()-start.getFullYear())*12+(now.getMonth()-start.getMonth());
  let anchor=new Date(start);anchor.setMonth(anchor.getMonth()+months);
  if(anchor>now){months--;anchor=new Date(start);anchor.setMonth(anchor.getMonth()+months);}
  let diff=Math.max(0,now-anchor),days=Math.floor(diff/86400000);diff%=86400000;
  $("#months").textContent=months;$("#days").textContent=days;$("#hours").textContent=String(Math.floor(diff/3600000)).padStart(2,"0");diff%=3600000;
  $("#minutes").textContent=String(Math.floor(diff/60000)).padStart(2,"0");$("#seconds").textContent=String(Math.floor((diff%60000)/1000)).padStart(2,"0");
}
updateCounter();setInterval(updateCounter,1000);

$$(".gift-card").forEach(card=>card.addEventListener("click",()=>{
  const [title,message]=giftContent[Number(card.dataset.gift)];showModal(title,message);burst(window.innerWidth/2,window.innerHeight/2,35);
}));
$$(".tree-light").forEach(light=>light.addEventListener("click",()=>{
  $("#treeMessage").textContent="✧ "+light.dataset.message+" ✧";light.animate([{transform:"scale(1)"},{transform:"scale(1.8)"},{transform:"scale(1)"}],{duration:500});
}));

let shownReasons=new Set();
$("#nextReason").addEventListener("click",()=>{
  if(shownReasons.size===reasons.length)shownReasons.clear();
  let choices=reasons.map((_,i)=>i).filter(i=>!shownReasons.has(i));let index=choices[Math.floor(Math.random()*choices.length)];
  shownReasons.add(index);$("#reasonNumber").textContent=String(shownReasons.size).padStart(2,"0")+" / 100";
  const text=$("#reasonText");text.animate([{opacity:0,transform:"translateY(12px)"},{opacity:1,transform:"none"}],{duration:450});
  text.textContent=reasons[index];burst(window.innerWidth/2,window.innerHeight*.65,12);
});
$("#nextReason").click();

$("#musicFile").addEventListener("change",e=>{
  const file=e.target.files[0];if(!file)return;
  const player=$("#audioPlayer");if(player.dataset.objectUrl)URL.revokeObjectURL(player.dataset.objectUrl);
  const url=URL.createObjectURL(file);player.src=url;player.dataset.objectUrl=url;player.load();player.play().catch(()=>showToast("Pulsa reproducir para escuchar tu canción."));
});

let finalOpened=false;
$("#finalGift").addEventListener("click",()=>{
  if(finalOpened)return;finalOpened=true;
  $("#finalGift").classList.add("hidden");$("#finalMessage").classList.remove("hidden");
  burst(window.innerWidth/2,window.innerHeight/2,180);fireworks();$("#finalMessage").scrollIntoView({behavior:"smooth",block:"center"});
});

function showToast(message){const t=$("#toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2600);}

/* Nieve ligera en canvas: cantidad adaptada al tamaño de pantalla. */
const snowCanvas=$("#snow"),snowCtx=snowCanvas.getContext("2d");let flakes=[];
function resizeCanvas(){[snowCanvas,$("#effects")].forEach(c=>{c.width=innerWidth*devicePixelRatio;c.height=innerHeight*devicePixelRatio;c.style.width=innerWidth+"px";c.style.height=innerHeight+"px";c.getContext("2d").setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);});flakes=Array.from({length:Math.min(110,Math.floor(innerWidth/5))},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*2.4+.5,s:Math.random()*.8+.35,w:Math.random()*1.2-.6}));}
addEventListener("resize",resizeCanvas);resizeCanvas();
function snowLoop(){snowCtx.clearRect(0,0,innerWidth,innerHeight);snowCtx.fillStyle="#fff8e9";flakes.forEach(f=>{snowCtx.globalAlpha=.35+f.r/4;snowCtx.beginPath();snowCtx.arc(f.x,f.y,f.r,0,Math.PI*2);snowCtx.fill();f.y+=f.s;f.x+=f.w;if(f.y>innerHeight+5){f.y=-5;f.x=Math.random()*innerWidth;}if(f.x>innerWidth)f.x=0;if(f.x<0)f.x=innerWidth;});requestAnimationFrame(snowLoop);}snowLoop();

/* Partículas y fuegos artificiales. */
const fx=$("#effects"),ctx=fx.getContext("2d");let particles=[];
function burst(x,y,count=40){for(let i=0;i<count;i++){const a=Math.random()*Math.PI*2,sp=Math.random()*4+1;particles.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,life:Math.random()*55+35,max:90,size:Math.random()*2.5+1,hue:Math.random()>.25?42:345});}}
function fxLoop(){ctx.clearRect(0,0,innerWidth,innerHeight);particles=particles.filter(p=>p.life>0);particles.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.025;p.vx*=.99;p.life--;ctx.globalAlpha=Math.max(0,p.life/p.max);ctx.fillStyle=`hsl(${p.hue} 85% 75%)`;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill();});ctx.globalAlpha=1;requestAnimationFrame(fxLoop);}fxLoop();
function fireworks(){let n=0;const timer=setInterval(()=>{burst(Math.random()*innerWidth,Math.random()*innerHeight*.55+innerHeight*.08,75);if(++n>9)clearInterval(timer);},420);}
