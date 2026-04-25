/* =========================
   ELEMENTS
========================= */
let now_playing = document.querySelector('.now-playing');
let track_art = document.querySelector('.track-art');
let track_name = document.querySelector('.track-name');
let track_artist = document.querySelector('.track-artist');

let playpause_btn = document.querySelector('.playpause-track');
let seek_slider = document.querySelector('.seek_slider');
let volume_slider = document.querySelector('.volume_slider');
let curr_time = document.querySelector('.current-time');
let total_duration = document.querySelector('.total-duration');
let wave = document.getElementById('wave');
let randomIcon = document.querySelector('.fa-random');

let curr_track = new Audio();

/* =========================
   STATE
========================= */
let track_index = 0;
let isPlaying = false;
let isRandom = false;
let updateTimer;

/* =========================
   MUSIC LIST
========================= */
const music_list = [
  {
    name: "Tajdar-e-Haram",
    artist: "Atif Aslam",
    img: "images/atif.jpg",
    music: "songs/tajdar-e-haram.mp3"
  },
  {
    name: "Tera Hony Laga Hun",
    artist: "Atif Aslam",
    img: "images/atif3.webp",
    music: "songs/tera hony laga hun.mp3"
  },
  {
    name: "Jeena Jeena",
    artist: "Atif Aslam",
    img: "images/atif2.jpg",
    music: "songs/jeena jeena.mp3"
  },
  {
    name: "Kahani Suno",
    artist: "Kaifi Khalil",
    img: "images/kafi.jpg",
    music: "songs/mujhy pyar huwa tha.mp3"
  },
  {
    name: "Guli Mata",
    artist: "Saad & Shreya",
    img: "images/img5.jpg",
    music: "songs/guli mata.mp3"
  },
   {
    name: "Jaany is Dill",
    artist: "Hadiqa Qiyani",
    img: "images/hadiqa.webp",
    music: "songs/jaany iss dill.mp3"
  },
   {
    name: "Chal AA ek Esi",
    artist: "Faheen Abdullah",
    img: "images/song.jpg",
    music: "songs/chal aa ek Aisi Nazam.mp3"
  },
   {
    name: "Panna Ki Qasam",
    artist: "Deepshikha Raina",
    img: "images/panna.webp",
    music: "songs/panna ki qasam.mp3"
  },
];

/* =========================
   LOAD TRACK
========================= */
function loadTrack(index) {
  clearInterval(updateTimer);
  reset();

  curr_track.src = music_list[index].music;
  curr_track.load();

  track_art.style.backgroundImage = "url(" + music_list[index].img + ")";
  track_name.textContent = music_list[index].name;
  track_artist.textContent = music_list[index].artist;
  now_playing.textContent = "Playing " + (index + 1) + " of " + music_list.length;

  updateTimer = setInterval(setUpdate, 1000);

  curr_track.onended = nextTrack;
}

/* =========================
   RESET
========================= */
function reset() {
  curr_time.textContent = "00:00";
  total_duration.textContent = "00:00";
  seek_slider.value = 0;
}

/* =========================
   PLAY / PAUSE
========================= */
function playpauseTrack() {
  isPlaying ? pauseTrack() : playTrack();
}

function playTrack() {
  curr_track.play();
  isPlaying = true;

  track_art.classList.add('rotate');
  if (wave) wave.classList.add('loader');

  playpause_btn.innerHTML = '<i class="fa fa-pause-circle fa-5x"></i>';
}

function pauseTrack() {
  curr_track.pause();
  isPlaying = false;

  track_art.classList.remove('rotate');
  if (wave) wave.classList.remove('loader');

  playpause_btn.innerHTML = '<i class="fa fa-play-circle fa-5x"></i>';
}

/* =========================
   NEXT / PREV
========================= */
function nextTrack() {
  if (isRandom) {
    track_index = Math.floor(Math.random() * music_list.length);
  } else {
    track_index = (track_index + 1) % music_list.length;
  }

  loadTrack(track_index);
  playTrack();
}

function prevTrack() {
  track_index = (track_index - 1 + music_list.length) % music_list.length;
  loadTrack(track_index);
  playTrack();
}

/* =========================
   SEEK & VOLUME
========================= */
function seekTo() {
  let seekto = curr_track.duration * (seek_slider.value / 100);
  curr_track.currentTime = seekto;
}

function setVolume() {
  curr_track.volume = volume_slider.value / 100;
}

/* =========================
   RANDOM
========================= */
function randomTrack() {
  isRandom = !isRandom;
  randomIcon.classList.toggle('randomActive');
}

/* =========================
   REPEAT
========================= */
function repeatTrack() {
  loadTrack(track_index);
  playTrack();
}

/* =========================
   UPDATE TIME
========================= */
function setUpdate() {
  if (!isNaN(curr_track.duration)) {
    let seekPosition = curr_track.currentTime * (100 / curr_track.duration);
    seek_slider.value = seekPosition;

    let currentMinutes = Math.floor(curr_track.currentTime / 60);
    let currentSeconds = Math.floor(curr_track.currentTime % 60);
    let durationMinutes = Math.floor(curr_track.duration / 60);
    let durationSeconds = Math.floor(curr_track.duration % 60);

    if (currentSeconds < 10) currentSeconds = "0" + currentSeconds;
    if (durationSeconds < 10) durationSeconds = "0" + durationSeconds;

    curr_time.textContent = currentMinutes + ":" + currentSeconds;
    total_duration.textContent = durationMinutes + ":" + durationSeconds;
  }
}

/* =========================
   SIDEBAR CLICK PLAY (IMPORTANT FIX)
========================= */
function loadAndPlay(index, element){

  track_index = index;
  loadTrack(track_index);
  playTrack();

  document.querySelectorAll(".song").forEach(s => s.classList.remove("active"));
  element.classList.add("active");
}

/* =========================
   SIDEBAR TOGGLE (HAMBURGER FIX)
========================= */
function toggleSidebar(){
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("overlay");
  const btn = document.getElementById("toggleBtn");

  sidebar.classList.toggle("show");
  overlay.classList.toggle("active");

  btn.innerHTML = sidebar.classList.contains("show") ? "✖" : "☰";
}

/* =========================
   INIT
========================= */
loadTrack(track_index);
