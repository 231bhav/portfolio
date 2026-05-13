// MAIN PROJECT TOGGLE
const sliderTrack =
  document.getElementById("sliderTrack");

const nextBtn =
  document.getElementById("nextBtn");

const prevBtn =
  document.getElementById("prevBtn");

let currentSlide = 0;

const cardWidth = 320;

nextBtn.addEventListener("click", () => {

  currentSlide++;

  const maxSlides =
    sliderTrack.children.length - 1;

  if (currentSlide > maxSlides) {
    currentSlide = 0;
  }

  sliderTrack.style.transform =
    `translateX(-${currentSlide * cardWidth}px)`;

});

prevBtn.addEventListener("click", () => {

  currentSlide--;

  const maxSlides =
    sliderTrack.children.length - 1;

  if (currentSlide < 0) {
    currentSlide = maxSlides;
  }

  sliderTrack.style.transform =
    `translateX(-${currentSlide * cardWidth}px)`;

});