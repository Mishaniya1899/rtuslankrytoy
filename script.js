function startLevelCounter(current, target, element) {
  if (current === target) {
    element.innerText = current + "lvl";
    element.classList.add("animated-level");
    return; 
  }

  element.innerText = current;

  setTimeout(() => {
    startLevelCounter(current + 1, target, element);
  }, 30); 
}

const display = document.getElementById('counter-display');
if (display) {
    startLevelCounter(0, 100, display);
}