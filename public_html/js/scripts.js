// انیمیشن دکمه فراخوانی
const ctaButton = document.querySelector('.cta-button');

ctaButton.addEventListener('mouseover', () => {
    ctaButton.style.transform = 'scale(1.1)';
    ctaButton.style.transition = 'all 0.3s ease';
});

ctaButton.addEventListener('mouseout', () => {
    ctaButton.style.transform = 'scale(1)';
});
