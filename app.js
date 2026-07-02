const keys = document.querySelectorAll(".key");

function playSound(keyCode) {

    const audio = document.querySelector(`audio[data-key="${keyCode}"]`);
    const key = document.querySelector(`.key[data-key="${keyCode}"]`);

    if (!audio) return;

    audio.currentTime = 0;
    audio.play();

    key.classList.add("playing");

    setTimeout(() => {
        key.classList.remove("playing");
    }, 150);
}


window.addEventListener("keydown", (e) => {
    playSound(e.keyCode);
});


keys.forEach((key) => {
    key.addEventListener("click", () => {
        playSound(key.dataset.key);
    });
});