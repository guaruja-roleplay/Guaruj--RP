const counters = document.querySelectorAll('[data-count]');

const animateCounter = (el) => {
  const target = Number(el.dataset.count || 0);
  let current = 0;
  const step = Math.max(1, Math.ceil(target / 40));

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = current;
  }, 35);
};

counters.forEach((counter) => animateCounter(counter));

document.getElementById('year').textContent = new Date().getFullYear();
