// const $ = (id) => document.getElementById(id);
// const appContext = window.APP_CONTEXT || "";
//
// let loveCount = 0;
// let marryCount = 0;
//
// const loveLines = [
//   "Please once again think 😒",
//   "I will take care of you forever 🥺",
//   "Please accept, Babyyyy… 🤌",
//   "My heart is waiting for that YES! 💗"
// ];
// const marryLines = [
//   "Please Baby, marry me… 🥺",
//   "I will share the work and do my part, promise! 💕",
//   "I want to make beautiful memories with you. ❤️",
//   "One more chance? 💍"
// ];
//
// $("loveNo").addEventListener("click", () => {
//   $("loveMessage").textContent = loveLines[Math.min(loveCount, loveLines.length - 1)];
//   loveCount++;
//   $("loveYes").style.transform = `scale(${Math.min(1 + loveCount * .12, 1.65)})`;
// });
//
// $("loveYes").addEventListener("click", () => {
//   $("loveScreen").classList.add("hidden");
//   $("marriageScreen").classList.remove("hidden");
// });
//
// $("marryNo").addEventListener("click", () => {
//   $("marryMessage").textContent = marryLines[Math.min(marryCount, marryLines.length - 1)];
//   marryCount++;
//   $("marryYes").style.transform = `scale(${Math.min(1 + marryCount * .13, 1.7)})`;
// });
//
// $("marryYes").addEventListener("click", () => {
//   $("marriageScreen").classList.add("hidden");
//   $("cakeScreen").classList.remove("hidden");
//   window.scrollTo({top: 0, behavior: "smooth"});
// });
//
// // Fetch the birthday wishes from the Java Servlet backend.
// async function loadBirthdayWishes() {
//   const box = $("wishBox");
//   try {
//     const response = await fetch(`${appContext}/api/birthday`);
//     if (!response.ok) throw new Error("Could not load wishes from Java backend.");
//     const data = await response.json();
//     box.innerHTML = "<h2>My Birthday Wishes For You 💌</h2>";
//     data.wishes.forEach((wish) => {
//       const article = document.createElement("article");
//       article.className = "backend-wish";
//       const title = document.createElement("h3");
//       title.textContent = wish.title;
//       const message = document.createElement("p");
//       message.textContent = wish.message;
//       article.append(title, message);
//       box.appendChild(article);
//     });
//   } catch (error) {
//     box.innerHTML = "<h2>My Birthday Wishes For You 💌</h2><p>Happy Birthday, my love! May your day be full of happiness and beautiful memories. ❤️</p>";
//     console.error(error);
//   }
// }
//
// function playBirthdayTune() {
//   const AudioContext = window.AudioContext || window.webkitAudioContext;
//   if (!AudioContext) {
//     $("musicNote").textContent = "🎵 Happy Birthday!";
//     $("musicNote").classList.remove("hidden");
//     return;
//   }
//   const audio = new AudioContext();
//   const notes = [
//     [523.25,.28],[523.25,.28],[587.33,.55],[523.25,.55],[698.46,.55],[659.25,.9],
//     [523.25,.28],[523.25,.28],[587.33,.55],[523.25,.55],[783.99,.55],[698.46,.9]
//   ];
//   let start = audio.currentTime + .08;
//   notes.forEach(([frequency,duration]) => {
//     const oscillator = audio.createOscillator();
//     const gain = audio.createGain();
//     oscillator.type = "sine";
//     oscillator.frequency.value = frequency;
//     gain.gain.setValueAtTime(.0001,start);
//     gain.gain.exponentialRampToValueAtTime(.12,start+.025);
//     gain.gain.setTargetAtTime(.0001,start+duration*.72,.08);
//     oscillator.connect(gain);
//     gain.connect(audio.destination);
//     oscillator.start(start);
//     oscillator.stop(start+duration);
//     start += duration+.06;
//   });
//   $("musicNote").classList.remove("hidden");
// }
//
// $("blowButton").addEventListener("click", () => {
//   const button = $("blowButton");
//   if (button.disabled) return;
//   button.disabled = true;
//   button.textContent = "Candles blown! ❤️";
//   $("cakeMessage").textContent = "Whoosh! May all your wishes come true! ✨";
//
//   document.querySelectorAll(".candle").forEach((candle,index) => {
//     setTimeout(() => {
//       candle.classList.add("out");
//       const smoke = document.createElement("span");
//       smoke.className = "smoke";
//       smoke.textContent = "〰";
//       smoke.style.cssText = "position:absolute;top:-35px;left:0;color:#aaa;font-size:23px;animation:smokeUp 1.2s forwards;pointer-events:none";
//       candle.appendChild(smoke);
//       setTimeout(() => smoke.remove(),1300);
//     },index*250);
//   });
//
//   // Browser audio starts after this user click.
//   try { playBirthdayTune(); }
//   catch (error) { console.error("Audio could not start:",error); }
//
//   setTimeout(async () => {
//     $("cakeScreen").classList.add("hidden");
//     $("birthdayScreen").classList.remove("hidden");
//     window.scrollTo({top:0,behavior:"smooth"});
//     await loadBirthdayWishes();
//   },1800);
// });
//
// // Floating hearts
// const heartsContainer = document.querySelector(".hearts");
// setInterval(() => {
//   const heart = document.createElement("span");
//   heart.className = "heart";
//   heart.textContent = ["♥","♡","✦"][Math.floor(Math.random()*3)];
//   heart.style.left = Math.random()*100+"%";
//   heart.style.fontSize = (16+Math.random()*22)+"px";
//   heart.style.animationDuration = (6+Math.random()*5)+"s";
//   heartsContainer.appendChild(heart);
//   setTimeout(() => heart.remove(),11000);
// },650);


const $ = (id) => document.getElementById(id);
const appContext = window.APP_CONTEXT || "";

let loveCount = 0;
let marryCount = 0;

const loveLines = [
  "Please once again think 😒",
  "I will take care of you forever 🥺",
  "Please accept, Babyyyy… 🤌",
  "My heart is waiting for that YES! 💗"
];
const marryLines = [
  "Please Baby, marry me… 🥺",
  "I will share the work and do my part, promise! 💕",
  "I want to make beautiful memories with you. ❤️",
  "One more chance? 💍"
];

$("loveNo").addEventListener("click", () => {
  $("loveMessage").textContent = loveLines[Math.min(loveCount, loveLines.length - 1)];
  loveCount++;
  $("loveYes").style.transform = `scale(${Math.min(1 + loveCount * .12, 1.65)})`;
});

$("loveYes").addEventListener("click", () => {
  $("loveScreen").classList.add("hidden");
  $("marriageScreen").classList.remove("hidden");
});

$("marryNo").addEventListener("click", () => {
  $("marryMessage").textContent = marryLines[Math.min(marryCount, marryLines.length - 1)];
  marryCount++;
  $("marryYes").style.transform = `scale(${Math.min(1 + marryCount * .13, 1.7)})`;
});

$("marryYes").addEventListener("click", () => {
  $("marriageScreen").classList.add("hidden");
  $("cakeScreen").classList.remove("hidden");
  window.scrollTo({top: 0, behavior: "smooth"});
});

// Fetch the birthday wishes from the Java Servlet backend.
async function loadBirthdayWishes() {
  const box = $("wishBox");
  try {
    const response = await fetch(`${appContext}/api/birthday`);
    if (!response.ok) throw new Error("Could not load wishes from Java backend.");
    const data = await response.json();
    box.innerHTML = "<h2>My Birthday Wishes For You 💌</h2>";
    data.wishes.forEach((wish) => {
      const article = document.createElement("article");
      article.className = "backend-wish";
      const title = document.createElement("h3");
      title.textContent = wish.title;
      const message = document.createElement("p");
      message.textContent = wish.message;
      article.append(title, message);
      box.appendChild(article);
    });
  } catch (error) {
    box.innerHTML = "<h2>My Birthday Wishes For You 💌</h2><p>Happy Birthday, my love! May your day be full of happiness and beautiful memories. ❤️</p>";
    console.error(error);
  }
}

// ---------------------------------------------------------------
// AUDIO: background birthday music + your own recorded voice message
// Files go in src/main/webapp/audio/  (see audio/ADD_AUDIO_HERE.txt)
// ---------------------------------------------------------------
const bgMusic = $("bgMusic");
const voiceMessage = $("voiceMessage");
const MUSIC_VOLUME = 0.40;   // background music volume
const DUCKED_VOLUME = 0.12;  // music volume while your voice is talking
let musicMuted = false;
let synthTimer = null;
let synthCtx = null;

// Fallback: synthesized "Happy Birthday" tune, used only if birthday-music file is missing.
function startSynthTune() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx || synthCtx) return;
  synthCtx = new Ctx();
  const notes = [
    [523.25,.28],[523.25,.28],[587.33,.55],[523.25,.55],[698.46,.55],[659.25,.9],
    [523.25,.28],[523.25,.28],[587.33,.55],[523.25,.55],[783.99,.55],[698.46,.9]
  ];
  const total = notes.reduce((sum,[,d]) => sum + d + .06, 0);
  const playOnce = () => {
    if (musicMuted) return;
    let t = synthCtx.currentTime + .08;
    notes.forEach(([frequency,duration]) => {
      const osc = synthCtx.createOscillator();
      const gain = synthCtx.createGain();
      osc.type = "sine";
      osc.frequency.value = frequency;
      gain.gain.setValueAtTime(.0001,t);
      gain.gain.exponentialRampToValueAtTime(.10,t+.025);
      gain.gain.setTargetAtTime(.0001,t+duration*.72,.08);
      osc.connect(gain);
      gain.connect(synthCtx.destination);
      osc.start(t);
      osc.stop(t+duration);
      t += duration+.06;
    });
  };
  playOnce();
  synthTimer = setInterval(playOnce,(total+1.5)*1000);
}

function startBackgroundMusic() {
  bgMusic.volume = MUSIC_VOLUME;
  bgMusic.muted = musicMuted;
  const p = bgMusic.play();
  if (p) p.catch((err) => {
    console.warn("birthday-music file could not play, using built-in tune:", err);
    startSynthTune();
  });
  // If the file doesn't exist at all, the <source> elements fire "error".
  bgMusic.addEventListener("error", startSynthTune, true);
  $("musicNote").classList.remove("hidden");
}

// Browsers (esp. Safari/iPhone) only allow audio that was "unlocked" by a tap.
// Call this inside a click handler so the voice message can start a moment later.
function unlockVoiceMessage() {
  voiceMessage.muted = true;
  const p = voiceMessage.play();
  if (p) p.then(() => {
    voiceMessage.pause();
    voiceMessage.currentTime = 0;
    voiceMessage.muted = false;
  }).catch(() => { voiceMessage.muted = false; });
}

function playVoiceMessage() {
  voiceMessage.muted = false;
  voiceMessage.currentTime = 0;
  const p = voiceMessage.play();
  if (p) p.catch((err) => console.warn("Voice message could not play:", err));
}

voiceMessage.addEventListener("play", () => { bgMusic.volume = DUCKED_VOLUME; });
voiceMessage.addEventListener("pause", () => { bgMusic.volume = MUSIC_VOLUME; });
voiceMessage.addEventListener("ended", () => { bgMusic.volume = MUSIC_VOLUME; });
voiceMessage.addEventListener("error", () => {
  console.error("Voice message file not found. Put voice-message.mp3 in /audio/");
}, true);

$("blowButton").addEventListener("click", () => {
  const button = $("blowButton");
  if (button.disabled) return;
  button.disabled = true;
  button.textContent = "Candles blown! ❤️";
  $("cakeMessage").textContent = "Whoosh! May all your wishes come true! ✨";

  document.querySelectorAll(".candle").forEach((candle,index) => {
    setTimeout(() => {
      candle.classList.add("out");
      const smoke = document.createElement("span");
      smoke.className = "smoke";
      smoke.textContent = "〰";
      smoke.style.cssText = "position:absolute;top:-35px;left:0;color:#aaa;font-size:23px;animation:smokeUp 1.2s forwards;pointer-events:none";
      candle.appendChild(smoke);
      setTimeout(() => smoke.remove(),1300);
    },index*250);
  });

  // Browser audio must start from this click. Music starts now; voice is unlocked now, played later.
  try { startBackgroundMusic(); unlockVoiceMessage(); }
  catch (error) { console.error("Audio could not start:",error); }

  setTimeout(async () => {
    $("cakeScreen").classList.add("hidden");
    $("birthdayScreen").classList.remove("hidden");
    window.scrollTo({top:0,behavior:"smooth"});
    playVoiceMessage();            // your own voice message
    await loadBirthdayWishes();
  },1800);
});

// Floating hearts
const heartsContainer = document.querySelector(".hearts");
setInterval(() => {
  const heart = document.createElement("span");
  heart.className = "heart";
  heart.textContent = ["♥","♡","✦"][Math.floor(Math.random()*3)];
  heart.style.left = Math.random()*100+"%";
  heart.style.fontSize = (16+Math.random()*22)+"px";
  heart.style.animationDuration = (6+Math.random()*5)+"s";
  heartsContainer.appendChild(heart);
  setTimeout(() => heart.remove(),11000);
},650);
