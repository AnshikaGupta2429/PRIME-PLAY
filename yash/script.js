function scrollLeft() {
  document.querySelector(".movie-container").scrollBy({
    left: -300,
    behavior: "smooth"
  });
}

function scrollRight() {
  document.querySelector(".movie-container").scrollBy({
    left: 300,
    behavior: "smooth"
  });
}