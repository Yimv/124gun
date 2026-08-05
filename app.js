// 124 Days Countdown Application Logic

document.addEventListener('DOMContentLoaded', () => {
  const video = document.getElementById('bg-video');
  const audioBtn = document.getElementById('btn-audio');
  const playBtn = document.getElementById('btn-play');
  const resetBtn = document.getElementById('btn-reset');
  const fullscreenBtn = document.getElementById('btn-fullscreen');
  
  const daysEl = document.getElementById('days');
  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');
  
  const progressBarFill = document.getElementById('progress-bar-fill');
  const percentText = document.getElementById('percent-text');
  const targetDateText = document.getElementById('target-date-text');

  const TOTAL_DAYS = 124;
  const TOTAL_DURATION_MS = TOTAL_DAYS * 24 * 60 * 60 * 1000;

  // Initialize Target Date
  let startTime = localStorage.getItem('124gun_start_time');
  if (!startTime) {
    startTime = Date.now();
    localStorage.setItem('124gun_start_time', startTime);
  } else {
    startTime = parseInt(startTime, 10);
  }

  let targetTime = startTime + TOTAL_DURATION_MS;

  function formatTargetDate(timestamp) {
    const d = new Date(timestamp);
    const dateStr = d.toLocaleDateString('tr-TR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
    const timeStr = d.toLocaleTimeString('tr-TR', {
      hour: '2-digit',
      minute: '2-digit'
    });
    return `${dateStr} - ${timeStr}`;
  }

  function updateCountdown() {
    const now = Date.now();
    const distance = targetTime - now;

    if (distance <= 0) {
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minutesEl.textContent = '00';
      secondsEl.textContent = '00';
      progressBarFill.style.width = '100%';
      percentText.textContent = '%100 Tamamlandı';
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    daysEl.textContent = String(days).padStart(2, '0');
    hoursEl.textContent = String(hours).padStart(2, '0');
    minutesEl.textContent = String(minutes).padStart(2, '0');
    secondsEl.textContent = String(seconds).padStart(2, '0');

    // Calculate elapsed percentage
    const elapsedMs = now - startTime;
    const elapsedPercent = Math.min(100, Math.max(0, (elapsedMs / TOTAL_DURATION_MS) * 100));
    progressBarFill.style.width = `${elapsedPercent.toFixed(2)}%`;
    percentText.textContent = `%${elapsedPercent.toFixed(2)} Geçti`;
  }

  // Set initial display
  targetDateText.textContent = `Hedef Tarih: ${formatTargetDate(targetTime)}`;
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // Reset Countdown Handler
  resetBtn.addEventListener('click', () => {
    if (confirm('124 günlük sayacı bugünden itibaren yeniden başlatmak istiyor musunuz?')) {
      const newStart = Date.now();
      localStorage.setItem('124gun_start_time', newStart);
      startTime = newStart;
      targetTime = startTime + TOTAL_DURATION_MS;
      targetDateText.textContent = `Hedef Tarih: ${formatTargetDate(targetTime)}`;
      updateCountdown();
    }
  });

  // Audio Toggle
  audioBtn.addEventListener('click', () => {
    if (video.muted) {
      video.muted = false;
      audioBtn.classList.add('active');
      audioBtn.querySelector('span').textContent = 'Sesi Kapat';
    } else {
      video.muted = true;
      audioBtn.classList.remove('active');
      audioBtn.querySelector('span').textContent = 'Sesi Aç';
    }
  });

  // Play / Pause Toggle
  playBtn.addEventListener('click', () => {
    if (video.paused) {
      video.play();
      playBtn.classList.remove('active');
      playBtn.querySelector('span').textContent = 'Duraklat';
    } else {
      video.pause();
      playBtn.classList.add('active');
      playBtn.querySelector('span').textContent = 'Oynat';
    }
  });

  // Fullscreen Toggle
  fullscreenBtn.addEventListener('click', () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => {
        console.warn('Fullscreen error:', err);
      });
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  });

  // Particle Canvas Effects
  initParticles();
});

function initParticles() {
  const canvas = document.getElementById('particles');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particleCount = 40;
  const particles = Array.from({ length: particleCount }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    radius: Math.random() * 2 + 0.5,
    alpha: Math.random() * 0.5 + 0.2,
    speedY: - (Math.random() * 0.4 + 0.1),
    speedX: (Math.random() - 0.5) * 0.2
  }));

  function animate() {
    ctx.clearRect(0, 0, width, height);

    particles.forEach(p => {
      p.y += p.speedY;
      p.x += p.speedX;

      if (p.y < 0) {
        p.y = height;
        p.x = Math.random() * width;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 215, 0, ${p.alpha})`;
      ctx.fill();
    });

    requestAnimationFrame(animate);
  }

  animate();
}
