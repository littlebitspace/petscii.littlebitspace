/* SCALING */

let currentScale = 1;
const sliderLinks = document.querySelectorAll('.font-size-toggle');

function updateSliderUI() {
  sliderLinks.forEach(link => link.textContent = parseFloat(link.dataset.scale) <= currentScale ? '#' : '.');
  document.documentElement.style.setProperty('--font-scale', currentScale);
  document.getElementById('font-size-value').textContent = `${currentScale}x`.padEnd(5, ' ');
}

sliderLinks.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const scale = parseFloat(link.dataset.scale);
    currentScale = scale;
    updateSliderUI();
  });
});


/* RUN FUNCTIONS */

updateSliderUI();

