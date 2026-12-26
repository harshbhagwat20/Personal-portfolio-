const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
document.querySelectorAll("#navLinks a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});
document.getElementById("year").textContent = new Date().getFullYear();
// Small reveal effect for section cards
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".skill-card, .project-card, .edu-card, .timeline-item").forEach(el => {
  el.classList.add("reveal");
  observer.observe(el);
});
// Gentle glowing circle particles drifting around the profile photo
const particleCanvas = document.querySelector('.portrait-particles');
if (particleCanvas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const ctx = particleCanvas.getContext('2d');
  let particles = [];
  let w = 0, h = 0;
  const resizeParticles = () => {
    const rect = particleCanvas.getBoundingClientRect();
    w = rect.width; h = rect.height;
    particleCanvas.width = Math.max(1, Math.round(w * devicePixelRatio));
    particleCanvas.height = Math.max(1, Math.round(h * devicePixelRatio));
    ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
    particles = Array.from({length: 30}, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: 1.2 + Math.random() * 3.2,
      vx: (Math.random() - .5) * .28, vy: -.18 - Math.random() * .38,
      alpha: .18 + Math.random() * .42,
      hue: Math.random() > .35 ? '151,132,255' : '195,218,255'
    }));
  };
  const drawParticles = () => {
    ctx.clearRect(0, 0, w, h);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.y < -8) { p.y = h + 8; p.x = Math.random() * w; }
      if (p.x < -8) p.x = w + 8; if (p.x > w + 8) p.x = -8;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.hue},${p.alpha})`;
      ctx.shadowBlur = 12; ctx.shadowColor = `rgba(${p.hue},.35)`; ctx.fill();
    });
    requestAnimationFrame(drawParticles);
  };
  resizeParticles();
  window.addEventListener('resize', resizeParticles);
  drawParticles();
}
