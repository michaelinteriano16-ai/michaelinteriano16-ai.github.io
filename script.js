// Important Dates
const loveStartDate = new Date("2026-08-17T17:00:00"); // Relationship start date
const loveStartDatesa = new Date("2026-10-17T17:00:00"); // Relationship start date
const aathilBirthday = new Date("1999-01-12T00:00:00"); // Aathil's birthday
const duckyBirthday = new Date("1998-12-19T00:00:00"); // Ducky's birthday

function updateAllCounters() {
  const now = new Date();
  
  // Update Love Duration
  updateLoveDuration(now);
  
  // Update Next Anniversary
  updateNextAnniversary(now);
  
  // Update Aathil's Birthday Countdown
  updateBirthdayCountdown(now, aathilBirthday, "aathil");
  
  // Update Ducky's Birthday Countdown
  updateBirthdayCountdown(now, duckyBirthday, "ducky");
}

function updateLoveDuration(now) {
  const difference = now - loveStartDate;
  
  // Calculate years
  const loveStartYear = loveStartDate.getFullYear();
  const currentYear = now.getFullYear();
  let years = currentYear - loveStartYear;
  
  // Adjust if birthday hasn't occurred yet this year
  const tempDate = new Date(loveStartDate);
  tempDate.setFullYear(currentYear);
  if (now < tempDate) {
    years--;
  }
  
  // Calculate days, hours, minutes, seconds
  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((difference % (1000 * 60)) / 1000);
  
  document.getElementById("love-years").textContent = years;
  document.getElementById("love-days").textContent = days;
  document.getElementById("love-hours").textContent = hours.toString().padStart(2, "0");
  document.getElementById("love-minutes").textContent = minutes.toString().padStart(2, "0");
  document.getElementById("love-seconds").textContent = seconds.toString().padStart(2, "0");
}

function updateNextAnniversary(now) {
  // Get next anniversary date (this year or next year)
  const nextAnniv = new Date(loveStartDatesa);
  nextAnniv.setFullYear(now.getFullYear());
  
  if (now > nextAnniv) {
    nextAnniv.setFullYear(now.getFullYear() + 1);
  }
  
  const difference = nextAnniv - now;
  
  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((difference % (1000 * 60)) / 1000);
  
  document.getElementById("anniv-days").textContent = days;
  document.getElementById("anniv-hours").textContent = hours.toString().padStart(2, "0");
  document.getElementById("anniv-minutes").textContent = minutes.toString().padStart(2, "0");
  document.getElementById("anniv-seconds").textContent = seconds.toString().padStart(2, "0");
}

function updateBirthdayCountdown(now, birthday, prefix) {
  // Get next birthday (this year or next year)
  const nextBday = new Date(birthday);
  nextBday.setFullYear(now.getFullYear());
  
  if (now > nextBday) {
    nextBday.setFullYear(now.getFullYear() + 1);
  }
  
  const difference = nextBday - now;
  
  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
  
  document.getElementById(`${prefix}-days`).textContent = days;
  document.getElementById(`${prefix}-hours`).textContent = hours.toString().padStart(2, "0");
  document.getElementById(`${prefix}-minutes`).textContent = minutes.toString().padStart(2, "0");
}

// Initialize and update every second
updateAllCounters();
setInterval(updateAllCounters, 1000);

/* Calendario de Adviento: funcionalidad independiente */
(() => {
  'use strict';
  const YEAR = 2026;
  const PREVIEW = document.body.dataset.preview === '1' || new URLSearchParams(location.search).get('preview') === '1';
  const STORAGE_KEY = `adviento-novios-${YEAR}-abiertas`;
  // Foto incluida en el repositorio. Cambia el archivo manteniendo esta ruta/nombre.
  const COUPLE_PHOTO = 'assets/fotos/nuestra-foto.jpeg';
  const surprises = [
    ['Un comienzo especial ❤️','Hoy comienza una aventura de 24 días. Mi regalo favorito de esta Navidad sigue siendo tenerte en mi vida.','Reto: dime qué es lo que más te ilusiona de este diciembre.'],
    ['Mi persona favorita','Si pudiera elegir a alguien para compartir todos mis días, volvería a elegirte a ti.','Reto: dame tres razones por las que te gusta estar conmigo.'],
    ['Tu sonrisa','Ojalá hoy sonrías mucho, especialmente porque hay alguien que se enamora un poquito más cada vez que te ve.','Reto: mándame tu selfie más bonita de hoy.'],
    ['Un abrazo pendiente','Hoy te debo el abrazo más largo del mundo. De esos que hacen que todo esté bien.','Vale por un abrazo de al menos 30 segundos. ¡No se puede rechazar!'],
    ['Mi casualidad favorita','De todas las casualidades bonitas que me ha regalado la vida, tú eres mi favorita.','Reto: recordemos cómo fue una de nuestras primeras conversaciones.'],
    ['Mi plan favorito','Mi plan favorito no tiene fecha ni lugar: simplemente estar contigo.','Plan: organicemos una cita, aunque sea sencilla y en casa.'],
    ['Nuestro pequeño mundo','No necesitamos un lugar perfecto. Nuestro lugar favorito es donde estamos juntos.','Plan: elijamos una película para ver acurrucados.'],
    ['Un secreto','¿Quieres saber un secreto? Todavía me pongo nervioso y emocionado cuando pienso en ti.','Reto: dime cuándo fue la última vez que te hice sonreír sin darte cuenta.'],
    ['Gracias por existir','Gracias por tus detalles, tus ocurrencias y por hacer mis días más bonitos.','Reto: digamos una cosa que agradecemos del otro.'],
    ['Un deseo','Hoy mi deseo es sencillo: que nunca nos falten motivos para reír y abrazarnos.','Reto: pidamos un deseo juntos mirando las luces de Navidad.'],
    ['Mil besos','Si pudiera enviarte un beso por cada vez que pienso en ti, ¡no terminarías de recibirlos nunca!','Esta tarjeta se canjea por 10 besos. Sí, los 10 cuentan.'],
    ['Nuestro equipo','No somos perfectos, pero somos un equipo. Y eso hace que todo sea más bonito.','Reto: cuéntame algo en lo que crees que hacemos un gran equipo.'],
    ['Una promesa','Prometo seguir conquistándote, incluso cuando ya conozca de memoria tu sonrisa.','Promesa: nunca dejar de cuidar los pequeños detalles.'],
    ['Mi lugar seguro','En tus brazos encuentro esa tranquilidad que no cambiaría por nada.','Vale por una tarde de abrazos sin mirar el teléfono.'],
    ['Una aventura','Quiero seguir coleccionando viajes, locuras, fotografías y recuerdos contigo.','Reto: hagamos una lista de tres lugares que queremos visitar juntos.'],
    ['Eres especial','No tienes que hacer nada extraordinario para hacerme feliz. Tu existencia ya lo consigue.','Reto: dime algo de mí que te parezca especial y yo te diré algo de ti.'],
    ['Un poquito de magia','Si la Navidad tiene magia, estoy seguro de que una parte de ella llegó cuando te conocí (2❤️).','Plan: Cena Romantica de Celebración.'],
    ['El futuro','Me emociona pensar en todas las historias que todavía nos faltan por vivir.','Reto: imaginemos cómo queremos celebrar nuestra próxima Navidad.'],
    ['Hoy te elijo','Entre millones de personas, mi corazón sigue encontrando razones para elegirte.','Dilo mirándome a los ojos: hoy también te elijo.'],
    ['Un recuerdo','Piensa en nuestro momento más bonito. Yo tengo muchos, y todos tienen algo en común: tú.','Reto: compartamos una foto de un recuerdo que nunca queremos olvidar.'],
    ['Mi mejor regalo','No necesito encontrar nada debajo del árbol si puedo seguir encontrando tu mano junto a la mía.','Vale por una cita navideña elegida entre los dos.'],
    ['Casi Navidad','Ya casi llega Navidad, pero mi ilusión más grande es seguir compartiendo muchas contigo.','Reto: dime qué tradición navideña te gustaría crear conmigo.'],
    ['Una cuenta regresiva','Falta poquito para Navidad. Hoy quiero recordarte que eres una de mis mayores alegrías.','Reto: escribe una pequeña nota de amor para abrir mañana.'],
    ['Nuestro regalo de Navidad','¡Feliz Navidad, mi amor! ❤️ Que esta sea una de muchas Navidades juntos. Te elegiría una y mil veces.','Regalo final: un beso, un abrazo enorme y la promesa de seguir creando recuerdos juntos.']
  ];
  const $ = id => document.getElementById(id);
  const grid = $('grid'), modal = $('modal');
  let opened = [];
  const couplePhoto = COUPLE_PHOTO;
  try { opened = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]').filter(n => Number.isInteger(n) && n >= 1 && n <= 24); } catch (_) {}

  const now = new Date();
  const start = new Date(YEAR, 11, 1);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const availableDay = PREVIEW ? 24 : (today.getFullYear() === YEAR && today >= start ? Math.min(24, today.getDate()) : 0);
  if (PREVIEW) {
    const banner = document.createElement('div'); banner.className = 'preview-banner';
    banner.textContent = 'MODO DE VISTA PREVIA · Puedes abrir las 24 tarjetas para probar la experiencia';
    document.querySelector('.page').prepend(banner);
  }
  $('photoHint').textContent = '♥ Foto del proyecto: ' + COUPLE_PHOTO;

  function progress() {
    const count = opened.length;
    $('progressText').textContent = `${count} de 24 sorpresas descubiertas`;
    $('progressPct').textContent = `${Math.round(count / 24 * 100)}%`;
    $('progressBar').style.width = `${count / 24 * 100}%`;
  }
  function saveOpened(day) {
    if (!opened.includes(day)) opened.push(day);
    opened.sort((a,b) => a-b);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(opened)); } catch (_) {}
    progress();
  }
  function hearts() {
    for (let i=0;i<12;i++) {
      const heart = document.createElement('span'); heart.className='float-heart'; heart.textContent = ['♥','♡','❤'][i%3];
      heart.style.left = `${8 + Math.random()*84}%`; heart.style.fontSize = `${14 + Math.random()*17}px`;
      heart.style.animationDelay = `${Math.random()*.65}s`; document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 3100);
    }
  }
  function showLetter(day) {
    const [title,message,activity] = surprises[day-1];
    $('dayLabel').textContent = `DÍA ${String(day).padStart(2,'0')} · DICIEMBRE`;
    $('letterTitle').textContent = title; $('message').textContent = message; $('activity').textContent = activity;
    const img = $('letterPhoto');
    img.onerror = () => { img.hidden = true; $('photoHint').textContent = 'No se encontró la foto. Revisa: ' + COUPLE_PHOTO; };
    img.onload = () => { img.hidden = false; };
    img.src = couplePhoto;
    modal.classList.add('show'); modal.setAttribute('aria-hidden','false'); $('close').focus(); hearts();
  }
  function render() {
    grid.replaceChildren();
    surprises.forEach((item,index) => {
      const day=index+1, isAvailable=day<=availableDay, isOpened=opened.includes(day);
      const btn=document.createElement('button'); btn.type='button'; btn.className=`day-card${isOpened?' opened':''}`; btn.disabled=!isAvailable;
      btn.setAttribute('aria-label',isAvailable?`Abrir sorpresa del día ${day}`:`Día ${day}, bloqueado hasta el ${day} de diciembre`);
      const num=document.createElement('span');num.className='day-number';num.textContent=String(day).padStart(2,'0');
      const icon=document.createElement('span');icon.className='day-icon';icon.textContent=isOpened?'💗':isAvailable?'💌':'🔒';
      const status=document.createElement('span');status.className='day-status';status.textContent=isOpened?'Descubierta':isAvailable?'Abrir sorpresa':'Próximamente';
      const seal=document.createElement('span');seal.className='seal';seal.textContent='✦';
      btn.append(num,icon,status,seal);
      btn.addEventListener('click',()=>{if(!isAvailable)return;saveOpened(day);btn.classList.add('opened');icon.textContent='💗';status.textContent='Descubierta';showLetter(day);});
      grid.append(btn);
    });
    progress();
  }
  function closeModal(){modal.classList.remove('show');modal.setAttribute('aria-hidden','true');}
  $('close').addEventListener('click',closeModal);
  modal.addEventListener('click',e=>{if(e.target.hasAttribute('data-close'))closeModal();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.classList.contains('show'))closeModal();});
  function toast(message){const el=$('toast');el.textContent=message;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2600);}
  render();
})();
