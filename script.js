
const WHITE_KEYS = ['z', 'x', 'c', 'v', 'b', 'n', 'm'];
const BLACK_KEYS = ['s', 'd', 'g', 'h', 'j'];

const whiteKeys = document.querySelectorAll('.key.white');
const blackKeys = document.querySelectorAll('.key.black');

// If the key is being held down, don't play the note again
  if (e.repeat) {
    return;
  }

//Select All keys
const keys = document.querySelectorAll('.key');

// --Listeners --//
//Add an event listener to each key
keys.forEach((key)=>{
    keys.addEventListener( 'click', () => playNote(key));
});

// -- Handlers -- //
function playNote(key) {
    const noteAudio = document.getElementById(key.dataset.note);
noteAudio.currentTime = 0;
noteAudio.play();
key.classlist.add('active');
}

noteAudio.addEventListener('ended', ()  => {
    key.classList.remove('active'); }
);


