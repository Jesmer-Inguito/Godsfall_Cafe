// PAGE SWITCHING
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(function(page) {
    page.classList.remove('active');
  });

  var target = document.getElementById(pageId + '-page');
  if (target) target.classList.add('active');

  document.querySelectorAll('[data-page]').forEach(function(link) {
    link.classList.toggle('active', link.dataset.page === pageId);
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// LOGO
document.getElementById('brand').addEventListener('click', function() {
  showPage('home');
});

// PAGE-LINKS AND BUTTONS
document.querySelectorAll('[data-page]').forEach(function(link) {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    showPage(this.dataset.page);
  });
});

// TAB SWITCHING
document.querySelectorAll('.menu-tab').forEach(function(tab) {
  tab.addEventListener('click', function() {
    document.querySelectorAll('.menu-tab').forEach(function(t) {
      t.classList.remove('active');
    });
    document.querySelectorAll('.menu-cat').forEach(function(c) {
      c.classList.remove('active');
    });

    tab.classList.add('active');
    document.getElementById(tab.dataset.tab + '-tab').classList.add('active');
  });
});

// PARTY BUTTONS
document.querySelectorAll('.party-btn').forEach(function(btn) {
  btn.addEventListener('click', function() {
    document.querySelectorAll('.party-btn').forEach(function(b) {
      b.classList.remove('active');
    });
    btn.classList.add('active');
  });
});

//TOAST
function showToast(msg) {
  var t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(function() {
    t.classList.remove('show');
  }, 4000);
}

//CONTACT FORM
document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();
  showToast('Message received. We will reach out soon.');
});

//RESERVATION FORM
document.getElementById('reservation-form').addEventListener('submit', function(e) {
  e.preventDefault();
  var success = document.getElementById('reservation-success');
  success.classList.add('show');
  showToast('Reservation confirmed! Check your email.');
  success.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

//FOOTER DYNAMIC HOURS
var hoursMap = {
  0: '9:00 AM – 8:00 PM',
  1: '7:00 AM – 9:00 PM',
  2: '7:00 AM – 9:00 PM',
  3: '7:00 AM – 10:00 PM',
  4: '7:00 AM – 10:00 PM',
  5: '7:00 AM – 11:00 PM',
  6: '8:00 AM – 11:00 PM'
};

var today = new Date().getDay();
document.getElementById('f-hours').textContent = hoursMap[today];

//BLOCK PAST DATES
var dateInput = document.getElementById('reserve-date');
if (dateInput) {
  dateInput.min = new Date().toISOString().split('T')[0];
}

// BACKGROUND MUSIC
var songs = [
  { title: 'Experience',                artist: 'Ludovico Einaudi', src: 'experience.mp3' },
  { title: 'On The Nature of Daylight', artist: 'Max Richter',      src: 'daylight.mp3' },
  { title: 'Comptine',                  artist: 'Yann Tiersen',     src: 'french.mp3' }
];

var currentIndex = -1;
var isMuted      = false;
var prevVolume   = 0.2;
var hasInteracted = false;

var audio     = document.getElementById('audio-player');
var muteBtn   = document.getElementById('mute-btn');
var volSlider = document.getElementById('vol-slider');

// RANDOM MUSIC GENERATOR (NO CONSECUTIVE REPEATS)
function getRandomIndex() {
  if (songs.length === 1) return 0;
  var random;
  do {
    random = Math.floor(Math.random() * songs.length);
  } while (random === currentIndex);
  return random;
}

// LOAD AND PLAY
function playSong(index) {
  currentIndex = index;
  audio.src    = songs[index].src;
  audio.volume = isMuted ? 0 : prevVolume;
  audio.play().catch(function() {});
}

// PLAY NEXT SONG AFTER ONE ENDS
audio.addEventListener('ended', function() {
  playSong(getRandomIndex());
});

// VOLUME SLIDER FILL
function updateSliderFill() {
  var value   = parseFloat(volSlider.value);
  var max     = parseFloat(volSlider.max);
  var percent = (value / max) * 100;
  volSlider.style.background =
    'linear-gradient(to right, var(--gold) ' + percent + '%, var(--gold-light) ' + percent + '%)';
}

// VOLUME CONTROL
volSlider.addEventListener('input', function() {
  audio.volume = parseFloat(this.value);
  prevVolume   = parseFloat(this.value);
  if (audio.volume === 0) {
    muteBtn.innerHTML = '&#128264;';
    isMuted           = true;
  } else {
    muteBtn.innerHTML = '&#128266;';
    isMuted           = false;
  }
  updateSliderFill();
});

// MUTE/UNMUTE
muteBtn.addEventListener('click', function() {
  if (isMuted) {
    audio.volume      = prevVolume;
    volSlider.value   = prevVolume;
    muteBtn.innerHTML = '&#128266;';
    isMuted           = false;
  } else {
    prevVolume        = audio.volume || 0.2;
    audio.volume      = 0;
    volSlider.value   = 0;
    muteBtn.innerHTML = '&#128264;';
    isMuted           = true;
  }
  updateSliderFill();
});

// SET DEFAULT VOLUME (NO AUTO PLAY)
audio.volume      = 0.2;
volSlider.value   = 0.2;
isMuted           = false;
muteBtn.innerHTML = '&#128266;';
updateSliderFill();

// INTERACT TO START MUSIC
document.addEventListener('click', function() {
  if (!hasInteracted) {
    hasInteracted = true;
    playSong(getRandomIndex());
  }
}, { once: true });