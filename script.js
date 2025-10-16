const bg = document.querySelector('.background');

/* Чтобы на фоне играл фальс Шопена №7! */
/* Не вижу причин его выключать, так что кнопки выключения не будет */
/* Если уж так хочется -- выключите звук на сайте или перезагрузите и не кликайте */
document.addEventListener('click', () => {
  const audio = document.getElementById('bgMusic');

  if (audio.paused) {
    audio.play().catch(err => {
      console.log('Автовоспроизведение заблокировано:', err);
    });
  }
}, { once: false });

/* Чтобы летали белые пушинки! */
function createSparkle() {
  const s = document.createElement('div');
  s.className = 'sparkle';
  s.style.left = Math.random() * 100 + '%';
  s.style.animationDuration = 7 + Math.random() * 7 + 's';
  s.style.width = s.style.height = 10 + Math.random() * 10 + 'px';
  bg.appendChild(s);
  setTimeout(() => bg.removeChild(s), 3000);
}
setInterval(createSparkle, 200);


/* Чтобы под курсором были звёздочки! */
const trailContainer = document.querySelector('.cursor-trail-container');

document.addEventListener("mousemove", e => {
  const star = document.createElement("div");
  star.textContent = "✦";
  star.style.position = "fixed";
  star.style.left = e.pageX + "px";
  star.style.top = e.pageY + "px";
  star.style.fontSize = (Math.random() * 20 + 10) + "px";
  star.style.pointerEvents = "none";
  star.style.color = ["#ff0", "#0ff", "#f0f", "#fff"][Math.floor(Math.random() * 4)];
  star.style.animation = "trail 1s ease-out";
  trailContainer.appendChild(star);
  setTimeout(() => star.remove(), 300);
});

/* Чтобы звёздочки плавно растворялись! */
const style = document.createElement("style");
style.textContent = `
@keyframes trail {
  from { opacity: 1; transform: scale(1) translateY(0); }
  to { opacity: 0; transform: scale(0.2) translateY(-20px); }
}`;
document.head.appendChild(style);
