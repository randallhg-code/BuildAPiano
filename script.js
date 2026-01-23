const WHITE_KEYS = ['z', 'x', 'c', 'v', 'b', 'n', 'm'];
const BLACK_KEYS = ['s', 'd', 'g', 'h', 'j'];

const whiteKeys = document.querySelectorAll('.key.white');
const blackKeys = document.querySelectorAll('.key.black');

// Keydown events
document.addEventListener('keydown', (e) => {
  if (e.repeat) return;


  if (whiteKeyIndex > -1) playNote(whiteKeys[whiteKeyIndex]);
  if (blackKeyIndex > -1) playNote(blackKeys[blackKeyIndex]);
});

// Click events
const keys = document.querySelectorAll('.key');
keys.forEach((key) => {
  key.addEventListener('click', () => playNote(key));
});

// Play the note
function playNote(key) {
  const noteAudio = document.getElementById(key.dataset.note);
  if (!noteAudio) return;

  noteAudio.currentTime = 0;
  noteAudio.play();
  key.classList.add('active');

  noteAudio.addEventListener('ended', () => {
    key.classList.remove('active');
  }, { once: true });
}



// Select all piano keys

keys.forEach(key => {
    key.addEventListener('click', () => {
        const note = key.dataset.note;
        const audio = document.getElementById(note);

        if (!audio) return;
        audio.currentTime = 0;
        audio.play();


    });
});


