// The player's controls appear when somebody starts the film.
document.querySelector(".play").addEventListener("click", (e) => {
  const film = document.querySelector("video.film");
  film.controls = true;
  film.play();
  film.focus();
  e.currentTarget.remove();
});
