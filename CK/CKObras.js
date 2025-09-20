const carousel = document.querySelector('.carousel');
const items = document.querySelectorAll('.carousel .item');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

let index = 0;

function updateCarousel() {
  carousel.style.transform = `translateX(-${index * 100}%)`;
}

prevBtn.addEventListener('click', () => {
  index = (index === 0) ? items.length - 1 : index - 1;
  updateCarousel();
});

nextBtn.addEventListener('click', () => {
  index = (index === items.length - 1) ? 0 : index + 1;
  updateCarousel();
});
