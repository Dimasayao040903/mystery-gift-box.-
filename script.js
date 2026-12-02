/* Personalize every message, song, and photo in this configuration object. */
const GIFT_CONFIG = {
  recipientName: "",
  senderName: "Someone who thinks you're amazing",
  welcomeMessage: "I made something special just for you.",
  flowerMessage: "Boys deserve flowers too, especially you.",
  letter: "I just wanted to tell you that you make life feel a little brighter. I admire the way you show up, the way you make people laugh, and all the little things that make you unmistakably you. I hope this reminds you how appreciated you are—not just today, but always.",
  playlistMessage: "Some songs just remind me of you.",
  playlist: [
    { title: "Panginip", artist: "Nicole", cover: "", audio: "" },
    { title: "The Way You Look Tonight", artist: "A little old-school romance", cover: "", audio: "" },
    { title: "Our Kind of Night", artist: "One for the memory book", cover: "", audio: "" }
  ],
  photographs: [
    { src: "assets/images/our-cat.png", caption: "Look who found the gift box" },
    { src: "", caption: "A moment worth keeping" },
    { src: "", caption: "More memories to come" }
  ],
  reasons: [
    "You make ordinary days better.",
    "Your laugh is completely contagious.",
    "You show up for the people you love.",
    "You make being yourself feel easy.",
    "You notice the little things.",
    "You have the kindest heart.",
    "You make me feel safe and understood.",
    "Your determination inspires me.",
    "You are effortlessly, wonderfully you.",
    "Everything is better with you around."
  ],
  finalMessage: "Of all the things in this little surprise, my favorite is still you. Thank you for being exactly who you are. You make my world a better place, and I hope you never forget how much you mean to me.",
  backgroundMusic: ""
};

const gifts = [
  { title: "Flowers for him", subtitle: "Because you deserve a bouquet", type: "flowers", art: "flower" },
  { title: "A letter for you", subtitle: "A few words from the heart", type: "letter", art: "letter" },
  { title: "Our playlist", subtitle: "Songs that sound a little like us", type: "playlist", art: "music" },
  { title: "Our memories", subtitle: "Moments worth keeping close", type: "memories", art: "photo" },
  { title: "Little things about you", subtitle: "Ten reasons, out of so many", type: "reasons", art: "star" },
  { title: "One last surprise", subtitle: "A little magic, saved for last", type: "final", art: "lock" }
];

const opened = new Set();
const welcomeScreen = document.querySelector("#welcome-screen");
const giftRoom = document.querySelector("#gift-room");
const giftGrid = document.querySelector("#gift-grid");
const dialog = document.querySelector("#gift-dialog");
const dialogContent = document.querySelector("#dialog-content");
const countdownScreen = document.querySelector("#countdown-screen");
const progressCount = document.querySelector("#progress-count");
const progressBar = document.querySelector("#progress-bar");
const progressFill = document.querySelector("#progress-fill");
const soundToggle = document.querySelector("#sound-toggle");
const musicToggle = document.querySelector("#music-toggle");
const backgroundAudio = document.querySelector("#background-audio");
const toast = document.querySelector("#toast");
let soundEnabled = false;
let musicPlaying = false;
let countdownTimer;
let toastTimer;
let typingTimer;
let previewTimer;
let activeTrackAudio;
let audioContext;

document.querySelector("#recipient-line").textContent = GIFT_CONFIG.recipientName ? `A little surprise for ${GIFT_CONFIG.recipientName}.` : "";
document.querySelector("#welcome-subtitle").textContent = GIFT_CONFIG.welcomeMessage;
if (GIFT_CONFIG.backgroundMusic) backgroundAudio.src = GIFT_CONFIG.backgroundMusic;

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 3300);
}

function playTone(frequency, duration, type = "sine") {
  if (!soundEnabled) return;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;
  audioContext = audioContext || new AudioContextClass();
  if (audioContext.state === "suspended") audioContext.resume();
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
  gain.gain.setValueAtTime(.055, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(.001, audioContext.currentTime + duration);
  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.start();
  oscillator.stop(audioContext.currentTime + duration);
}

function makeConfetti(amount = 50) {
  const colors = ["#D4AF37", "#669BBC", "#F5F5F5", "#b28c32", "#416d8a"];
  for (let index = 0; index < amount; index += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.backgroundColor = colors[index % colors.length];
    piece.style.setProperty("--drift", `${Math.random() * 180 - 90}px`);
    piece.style.setProperty("--duration", `${2.2 + Math.random() * 2.4}s`);
    piece.style.animationDelay = `${Math.random() * .7}s`;
    document.body.append(piece);
    setTimeout(() => piece.remove(), 5300);
  }
}

const cardIcons = {
  flower: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 24c-3-7-11-8-12-2-1 5 6 8 12 3Zm0 0c-3-7 1-14 6-11 5 3 2 10-5 12Zm0 0c4-7 12-6 12 0 0 5-7 7-12 2Zm0 0c5 6 2 13-4 11-5-2-4-9 3-12Zm0 0c-7 5-14 1-11-5 2-5 9-3 12 4Z"/><circle cx="24" cy="24" r="3"/><path d="M24 28v14m0-7c-5-5-9-3-9 0 3 3 6 3 9 2m0-5c4-5 9-4 9 0-3 3-6 3-9 2"/></svg>',
  letter: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="7" y="12" width="34" height="25" rx="2"/><path d="m8 14 16 13 16-13M8 36l12-11m20 11L28 25"/><path d="m24 20 .8 2.4H27l-1.8 1.4.7 2.3-1.9-1.4-1.9 1.4.7-2.3-1.8-1.4h2.3z"/></svg>',
  music: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M28 34V11l13-3v23"/><path d="M28 16l13-3"/><ellipse cx="22" cy="35" rx="6" ry="4"/><ellipse cx="35" cy="32" rx="6" ry="4"/></svg>',
  photo: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 8h29v32H8z"/><path d="M13 13h19v18H13z"/><circle cx="27" cy="18" r="2"/><path d="m14 29 6-7 5 5 3-3 4 5M18 36h10"/></svg>',
  star: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="m24 5 5.8 12 13.2 1.8-9.6 9.2 2.3 13-11.7-6.2-11.7 6.2 2.3-13L5 18.8 18.2 17 24 5Z"/></svg>',
  lock: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="9" y="21" width="30" height="22" rx="3"/><path d="M15 21v-7a9 9 0 0 1 18 0v7m-9 9v5"/></svg>'
};

function renderGiftCards() {
  giftGrid.replaceChildren();
  gifts.forEach(gift => {
    const locked = gift.type === "final" && opened.size < 5;
    const isOpened = opened.has(gift.type);
    const card = document.createElement("article");
    card.className = `gift-card${locked ? " is-locked" : ""}${isOpened ? " is-opened" : ""}`;
    const status = locked ? "LOCKED" : isOpened ? "OPENED" : "OPEN";
    card.innerHTML = `<span class="card-status">${status}</span><span class="card-art">${cardIcons[gift.art]}</span><h3>${gift.title}</h3><p>${gift.subtitle}</p>`;
    const button = document.createElement("button");
    button.className = "gift-card-button";
    button.type = "button";
    button.disabled = locked;
    button.setAttribute("aria-label", `${locked ? "Locked: " : isOpened ? "Reopen: " : "Open: "}${gift.title}`);
    button.addEventListener("click", () => openGift(gift));
    card.append(button);
    giftGrid.append(card);
  });
  progressCount.textContent = `${opened.size} of 6 opened`;
  progressFill.style.width = `${opened.size / 6 * 100}%`;
  progressBar.setAttribute("aria-valuenow", String(opened.size));
}

function countdown() {
  if (!countdownScreen.classList.contains("is-hidden")) return;
  const number = document.querySelector("#countdown-number");
  let count = 3;
  number.textContent = String(count);
  countdownScreen.classList.remove("is-hidden");
  playTone(440, .12);
  countdownTimer = setInterval(() => {
    count -= 1;
    if (count === 0) {
      clearInterval(countdownTimer);
      countdownScreen.classList.add("is-hidden");
      welcomeScreen.classList.add("opening");
      makeConfetti(65);
      playTone(660, .35, "triangle");
      setTimeout(() => {
        welcomeScreen.classList.add("is-hidden");
        welcomeScreen.classList.remove("opening");
        giftRoom.classList.remove("is-hidden");
        const name = GIFT_CONFIG.recipientName;
        document.querySelector("#room-subtitle").textContent = name
          ? `Five little moments, and one saved just for last, ${name}.`
          : "Five little moments, and one saved just for last.";
        document.querySelector("#room-title").innerHTML = `Surprise, <em>${name ? `${escapeHtml(name)}, handsome!` : "handsome!"}</em>`;
        renderGiftCards();
        document.querySelector("#room-title").focus();
      }, 1100);
    } else {
      number.textContent = String(count);
      number.style.animation = "none";
      void number.offsetWidth;
      number.style.animation = "";
      playTone(450 + count * 40, .12);
    }
  }, 850);
}

function roseMarkup(index) {
  const colors = ["#507ea0", "#f0eee6", "#7095ae", "#dce4e7", "#416b8a"];
  const color = colors[index];
  return `<g class="bloom-flower" style="--bloom-delay:${index * .13}s"><path d="M${62 + index * 18} 131 C${58 + index * 18} 105 ${58 + index * 18} 90 ${63 + index * 18} 69" fill="none" stroke="#71947c" stroke-width="2"/><path d="M${61 + index * 18} 111 q-14-14-16-3 5 11 17 8m2-18q12-15 15-4-2 10-15 11" fill="#70947a"/><circle cx="${63 + index * 18}" cy="${68 + (index % 2) * 9}" r="12" fill="${color}"/><ellipse cx="${63 + index * 18}" cy="${59 + (index % 2) * 9}" rx="5" ry="9" fill="${color}"/><ellipse cx="${72 + index * 18}" cy="${67 + (index % 2) * 9}" rx="8" ry="5" fill="${color}"/><ellipse cx="${54 + index * 18}" cy="${68 + (index % 2) * 9}" rx="8" ry="5" fill="${color}"/><ellipse cx="${63 + index * 18}" cy="${76 + (index % 2) * 9}" rx="5" ry="8" fill="${color}"/><circle cx="${63 + index * 18}" cy="${68 + (index % 2) * 9}" r="4" fill="#d4af37"/></g>`;
}

function bouquetMarkup() {
  return `<div class="bouquet-wrap"><svg class="bouquet-svg" viewBox="0 0 220 180" role="img" aria-label="An illustrated bouquet of blue and white roses wrapped in black paper"><defs><linearGradient id="wrap" x1="0" x2="1"><stop stop-color="#070b11"/><stop offset=".5" stop-color="#26354a"/><stop offset="1" stop-color="#0b1018"/></linearGradient><linearGradient id="ribbon" x1="0" x2="1"><stop stop-color="#927020"/><stop offset=".5" stop-color="#e2c34c"/><stop offset="1" stop-color="#99721e"/></linearGradient></defs><path d="M42 96 177 93 141 168 79 168Z" fill="url(#wrap)" stroke="#8193a6" stroke-opacity=".45"/><path d="m42 96 39 15 28 57M177 93l-68 75" fill="none" stroke="#66788c" stroke-opacity=".4"/><path d="m78 166 32-1 31 3" fill="none" stroke="url(#ribbon)" stroke-width="4"/><path d="M109 166c-12 3-24 0-28-7 10-1 19 1 28 5 2-8 9-12 17-11-1 7-6 12-17 13" fill="none" stroke="#d4af37" stroke-width="3"/>${[0,1,2,3,4].map(roseMarkup).join("")}<path d="M41 96 76 54l-1 40m101-1-26-42 2 39" fill="none" stroke="#111923" stroke-width="3"/></svg><div class="petal-fall" aria-hidden="true">${Array.from({ length: 8 }, (_, i) => `<span style="--i:${i};--delay:${i * -.39}s;--petal:${i % 2 ? "#f0eee6" : "#669BBC"}"></span>`).join("")}</div></div>`;
}

function openGift(gift) {
  if (gift.type === "final" && opened.size < 5) {
    showToast("Open the first five surprises to reveal your last gift.");
    return;
  }
  stopTrack();
  clearInterval(typingTimer);
  dialogContent.innerHTML = giftMarkup(gift);
  if (!dialog.open) dialog.showModal();
  opened.add(gift.type);
  renderGiftCards();
  playTone(gift.type === "final" ? 760 : 570, .28, "triangle");
  if (gift.type === "final") makeConfetti(75);
  if (gift.type === "flowers") makeConfetti(22);
  if (gift.type === "letter") startLetterTyping();
  if (gift.type === "playlist") bindPlaylist();
  if (gift.type === "memories") bindPhotoFallbacks();
  if (gift.type === "reasons") bindReasons();
}

function startLetterTyping() {
  const target = dialogContent.querySelector("#typed-letter");
  const text = GIFT_CONFIG.letter;
  let index = 0;
  typingTimer = setInterval(() => {
    target.textContent += text.charAt(index);
    index += 1;
    if (index >= text.length) {
      clearInterval(typingTimer);
      target.insertAdjacentHTML("beforeend", `<span class="letter-signoff">Always in your corner,<br>${escapeHtml(GIFT_CONFIG.senderName)}</span>`);
    }
  }, 23);
  setTimeout(() => dialogContent.querySelector(".envelope")?.classList.add("open"), 130);
}

function giftMarkup(gift) {
  const heading = `<p class="dialog-eyebrow">A PRIVATE LITTLE REVEAL</p><h2 class="dialog-title" id="dialog-title">${gift.title}</h2>`;
  if (gift.type === "flowers") {
    return `${heading}<p class="dialog-copy">${escapeHtml(GIFT_CONFIG.flowerMessage)}</p>${bouquetMarkup()}<p class="dialog-copy">A little color for someone who makes life brighter.</p>`;
  }
  if (gift.type === "letter") {
    return `${heading}<div class="envelope" aria-label="Black envelope with a gold wax seal opening"><span class="envelope-flap"></span><span class="wax-seal">✦</span></div><p class="dialog-copy">A note, written just for you.</p><div class="letter-paper" id="typed-letter" aria-live="polite"></div>`;
  }
  if (gift.type === "playlist") {
    return `${heading}<p class="dialog-copy">${escapeHtml(GIFT_CONFIG.playlistMessage)}</p><div class="song-list">${GIFT_CONFIG.playlist.slice(0, 8).map((song, index) => `<div class="song-row"><div class="album-cover" data-cover-index="${index}" aria-hidden="true">♪</div><div class="song-meta"><strong>${escapeHtml(song.title)}</strong><span>${escapeHtml(song.artist)}</span><div class="song-progress" data-progress-index="${index}"><span></span></div></div><button class="song-play" type="button" data-song-index="${index}" aria-label="Play ${escapeHtml(song.title)}" aria-pressed="false">▶</button></div>`).join("")}</div><p class="song-fallback" id="song-fallback">Press play to hear a preview or add your own audio files in GIFT_CONFIG.</p>`;
  }
  if (gift.type === "memories") {
    return `${heading}<p class="dialog-copy">A few little frames, ready for your favorite memories.</p><div class="memory-gallery">${GIFT_CONFIG.photographs.slice(0, 3).map((photo, index) => `<article class="polaroid" style="--tilt:${index % 2 ? "2deg" : "-2deg"};--delay:${index * .25}s"><div class="photo-frame"><span aria-hidden="true">✦</span>${photo.src ? `<img data-photo-index="${index}" src="${escapeHtml(photo.src)}" alt="${escapeHtml(photo.caption)}" loading="lazy">` : ""}</div><p class="photo-caption">${escapeHtml(photo.caption)}</p></article>`).join("")}</div><p class="dialog-copy memory-help">Add your own image paths in the <code>GIFT_CONFIG</code> object.</p>`;
  }
  if (gift.type === "reasons") {
    return `${heading}<p class="dialog-copy">Tap a star. Each one has a reason.</p><div class="reason-grid">${GIFT_CONFIG.reasons.slice(0, 10).map((_, index) => `<button class="reason-star" type="button" data-reason-index="${index}" aria-label="Reveal reason ${index + 1}" aria-pressed="false">✦</button>`).join("")}</div><p class="reason-message" id="reason-message" aria-live="polite">Pick a star to find out.</p>`;
  }
  return `${heading}<p class="dialog-copy">You opened every surprise. This last one is from the heart.</p><div class="final-scene" aria-label="Cinematic midnight sky with shooting stars, golden fireworks, and a glowing heart"><span class="shooting-star"></span><span class="shooting-star two"></span><span class="firework one"></span><span class="firework two"></span><span class="firework three"></span><span class="final-heart" aria-hidden="true">♥</span></div><p class="final-message">${escapeHtml(GIFT_CONFIG.finalMessage)}</p><p class="final-signoff">With love, ${escapeHtml(GIFT_CONFIG.senderName)}</p><button class="dialog-action final-replay" id="final-replay" type="button">↻ &nbsp; Relive the surprise</button>`;
}

function bindPhotoFallbacks() {
  dialogContent.querySelectorAll(".photo-frame img").forEach(image => {
    image.addEventListener("error", () => image.remove(), { once: true });
    image.addEventListener("load", () => {
      const placeholder = image.parentElement.querySelector("span");
      if (placeholder) placeholder.remove();
    }, { once: true });
  });
}

function bindReasons() {
  const message = dialogContent.querySelector("#reason-message");
  dialogContent.querySelectorAll(".reason-star").forEach(button => {
    button.addEventListener("click", () => {
      dialogContent.querySelectorAll(".reason-star").forEach(star => star.setAttribute("aria-pressed", "false"));
      button.setAttribute("aria-pressed", "true");
      message.textContent = GIFT_CONFIG.reasons[Number(button.dataset.reasonIndex)];
      playTone(690, .17);
    });
  });
}

function stopTrack() {
  clearInterval(previewTimer);
  if (activeTrackAudio) {
    activeTrackAudio.pause();
    activeTrackAudio = null;
  }
  dialogContent.querySelectorAll(".song-play[aria-pressed='true']").forEach(button => {
    button.setAttribute("aria-pressed", "false");
    button.textContent = "▶";
    button.setAttribute("aria-label", `Play ${GIFT_CONFIG.playlist[Number(button.dataset.songIndex)].title}`);
  });
  dialogContent.querySelectorAll(".song-progress").forEach(progress => progress.classList.remove("is-playing"));
}

function bindPlaylist() {
  dialogContent.querySelectorAll(".song-play").forEach(button => {
    button.addEventListener("click", async () => {
      const index = Number(button.dataset.songIndex);
      const song = GIFT_CONFIG.playlist[index];
      if (button.getAttribute("aria-pressed") === "true") {
        stopTrack();
        return;
      }
      stopTrack();
      button.setAttribute("aria-pressed", "true");
      button.textContent = "Ⅱ";
      button.setAttribute("aria-label", `Pause ${song.title}`);
      const progress = dialogContent.querySelector(`[data-progress-index="${index}"]`);
      progress.classList.add("is-playing");
      if (song.cover) {
        const cover = dialogContent.querySelector(`[data-cover-index="${index}"]`);
        const image = document.createElement("img");
        image.src = song.cover;
        image.alt = "";
        image.addEventListener("error", () => image.remove(), { once: true });
        cover.replaceChildren(image);
      }
      if (song.audio) {
        activeTrackAudio = new Audio(song.audio);
        activeTrackAudio.addEventListener("ended", stopTrack, { once: true });
        activeTrackAudio.addEventListener("error", () => {
          stopTrack();
          showToast(`Couldn't play "${song.title}". Check its audio path in GIFT_CONFIG.`);
        }, { once: true });
        try {
          await activeTrackAudio.play();
          document.querySelector("#song-fallback").textContent = `Now playing: ${song.title}`;
        } catch {
          stopTrack();
          showToast(`Couldn't play "${song.title}". Check its audio path in GIFT_CONFIG.`);
        }
      } else {
        document.querySelector("#song-fallback").textContent = `Previewing ${song.title} — add an audio file in GIFT_CONFIG to hear the full song.`;
        previewTimer = setTimeout(stopTrack, 12000);
      }
      playTone(520, .12);
    });
  });
}

function resetExperience() {
  clearInterval(countdownTimer);
  clearInterval(typingTimer);
  stopTrack();
  if (dialog.open) dialog.close();
  opened.clear();
  giftRoom.classList.add("is-hidden");
  welcomeScreen.classList.remove("is-hidden", "opening");
  countdownScreen.classList.add("is-hidden");
  renderGiftCards();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelector("#open-main-gift").addEventListener("click", countdown);
const mainGift = document.querySelector("#main-gift");
mainGift.addEventListener("click", countdown);
mainGift.addEventListener("keydown", event => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    countdown();
  }
});
document.querySelector("#dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener("close", () => {
  clearInterval(typingTimer);
  stopTrack();
});
dialogContent.addEventListener("click", event => {
  if (event.target.closest("#final-replay")) resetExperience();
});
document.querySelector("#replay-button").addEventListener("click", resetExperience);
soundToggle.addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  soundToggle.setAttribute("aria-pressed", String(soundEnabled));
  soundToggle.setAttribute("aria-label", soundEnabled ? "Turn sound effects off" : "Turn sound effects on");
  soundToggle.querySelector(".control-label").textContent = soundEnabled ? "Sound on" : "Sound off";
  playTone(640, .15);
});
musicToggle.addEventListener("click", async () => {
  if (!GIFT_CONFIG.backgroundMusic) {
    showToast("Add a music file path to GIFT_CONFIG.backgroundMusic to enable background music.");
    return;
  }
  if (musicPlaying) {
    backgroundAudio.pause();
    musicPlaying = false;
  } else {
    try {
      await backgroundAudio.play();
      musicPlaying = true;
    } catch {
      showToast("Background music could not be played. Check its configured file path.");
      return;
    }
  }
  musicToggle.setAttribute("aria-pressed", String(musicPlaying));
  musicToggle.setAttribute("aria-label", musicPlaying ? "Pause background music" : "Play background music");
  musicToggle.querySelector(".control-label").textContent = musicPlaying ? "Music on" : "Music";
});
backgroundAudio.addEventListener("error", () => {
  if (GIFT_CONFIG.backgroundMusic) showToast("Background music could not be loaded. Check its configured file path.");
});

renderGiftCards();
