document.addEventListener("DOMContentLoaded", () => {
  const bars = document.querySelectorAll(".progress-bar");

  bars.forEach(bar => {
    const target = parseInt(bar.dataset.progress, 10) || 0;
    let count = 0;

    const startDelay = 200;
    const stepDelay = 15;

    setTimeout(() => {
      const span = bar.querySelector("span");
      const counter = setInterval(() => {
        if (count >= target) {
          count = target;
          span.textContent = count + "%";
          bar.style.width = count + "%";
          clearInterval(counter);
          return;
        }
        span.textContent = count + "%";
        bar.style.width = count + "%";
        count++;
      }, stepDelay);
    }, startDelay);
  });
});
