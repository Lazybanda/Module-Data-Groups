const images = [
  "./assets/cute-cat-a.png",
  "./assets/cute-cat-b.jpg",
  "./assets/cute-cat-c.jpg",
];

// Write your code here
const backBtn = document.getElementById("backward-btn");
const forwardBtn = document.getElementById("forward-btn");
const carouselEl = document.getElementById("carousel-img");

let currIndex = 0;

forwardBtn.addEventListener("click", () => {
  currIndex++;
  if (currIndex >= images.length) {
    currIndex = 0;
  }

  carouselEl.src = images[currIndex];
});

backBtn.addEventListener("click", () => {
  currIndex--;

  if (currIndex < 0) {
    currIndex = images.length - 1;
  }

  carouselEl.src = images[currIndex];
});
