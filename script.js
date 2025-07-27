document.addEventListener('DOMContentLoaded', function() {
  const slider = document.querySelector('.testimonial-slider');
  const cards = document.querySelectorAll('.testimonial-card');
  let current = 0;
  if (cards.length > 1) {
    cards.forEach((card, i) => {
      card.style.display = i === 0 ? 'block' : 'none';
    });
    setInterval(() => {
      cards[current].style.display = 'none';
      current = (current + 1) % cards.length;
      cards[current].style.display = 'block';
    }, 5000);
  }
}); 