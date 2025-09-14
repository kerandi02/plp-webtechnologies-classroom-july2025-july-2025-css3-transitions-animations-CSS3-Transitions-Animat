/* ====== Part 2: JavaScript Functions ====== */

// Example: Local vs Global scope
let globalCount = 0; // global variable

function increaseCount(step) {
  // local variable
  let localStep = step || 1;
  globalCount += localStep;
  return globalCount; // returning value
}

function resetCount() {
  globalCount = 0;
  return globalCount;
}

/* ====== Part 3: Combining CSS + JS ====== */

// Select elements
const box = document.querySelector('.box');
const animateBtn = document.getElementById('animateBtn');
const resetBtn = document.getElementById('resetBtn');
const modal = document.getElementById('modal');
const openModalBtn = document.getElementById('openModalBtn');
const closeModalBtn = document.getElementById('closeModalBtn');

// Function to trigger CSS animation dynamically
function animateBox(times) {
  let count = increaseCount(times); // use function with return value
  box.style.transform = `translateX(${count * 20}px)`;
  box.style.transition = "transform 0.5s ease";
}

// Function to reset
function resetBox() {
  resetCount();
  box.style.transform = "translateX(0)";
}

// Event listeners
animateBtn.addEventListener('click', () => animateBox(1));
resetBtn.addEventListener('click', resetBox);

// Modal functions
function openModal() {
  modal.style.display = "flex";
  modal.classList.add("show");
}

function closeModal() {
  modal.style.display = "none";
  modal.classList.remove("show");
}

openModalBtn.addEventListener('click', openModal);
closeModalBtn.addEventListener('click', closeModal);

// Clicking outside modal closes it
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
