const keys = document.querySelectorAll(".keys .key");
const sounds = document.querySelectorAll("audio");

//event listeners
keys.forEach((key) => {
  key.addEventListener("click", handleClick);
});

document.addEventListener("keydown", handleKey);

function handleKey(e) {
  //visual effect
  executeVisual(e.keyCode);
  playSound(e.keyCode);
  //audio effect
}
//functions
function handleClick(e) {
  let keyClicked = e.currentTarget.dataset.key;
  executeVisual(keyClicked);
  playSound(keyClicked);
}

function executeVisual(keyCode) {
  keys.forEach((keyPressed) => {
    if (keyPressed.dataset.key == keyCode) {
      //keyPressed is the same as e.currentTarget in the handleClick function
      keyPressed.classList.add("keypress");
      let key = keyPressed;
      setTimeout((key) => {
        keyPressed.classList.remove("keypress");
      }, 100);
    }
  });
}

function playSound(keyCode) {
  sounds.forEach((soundPressed) => {
    if (soundPressed?.dataset.key == keyCode) {
      soundPressed.currentTime = 0;
      soundPressed.play();
    }
  });
}
