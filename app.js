const progressBar = document.getElementById('progress');
const percentText = document.getElementById('percent');

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrollPercent = Math.round((scrollTop / docHeight) * 100);

  // Angle for conic-gradient
  const angle = (scrollPercent / 100) * 360;

  // Three-color gradient
  progressBar.style.background = `conic-gradient(
    #ff4d4d 0deg ${angle * 0.33}deg,
    #ffff4d ${angle * 0.33}deg ${angle * 0.66}deg,
    #4dff4d ${angle * 0.66}deg ${angle}deg,
    #444 ${angle}deg 360deg
  )`;

  percentText.textContent = `${scrollPercent}%`;
});





