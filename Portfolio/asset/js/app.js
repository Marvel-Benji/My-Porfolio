const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');
const navItems = document.querySelectorAll('.nav-links a');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');

  menuToggle.classList.toggle('active');
});

// Close menu after click
navItems.forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
    menuToggle.classList.remove('active');
  });
});

// Typing Animation
const typingText = document.getElementById('typing-text');
const words = [
  'Beginner Web Developer',
  'Frontend Learner',
  'HTML . CSS . JavaScript'
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const currentWord = words[wordIndex];
  if (isDeleting) {
    typingText.textContent = currentWord.substring(0, charIndex--);
  } else {
    typingText.textContent = currentWord.substring(0, charIndex++);
  }

  let speed = isDeleting ? 50 : 100;

  if (!isDeleting && charIndex === currentWord.length + 1) {
    speed = 1500;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false; wordIndex = (wordIndex + 1) % words.length;
  }

  setTimeout(typeEffect, speed);

}

typeEffect();

const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light-mode');

  if (document.body.classList.contains('light-mode')) {
    themeToggle.textContent = '☀'
  } else {
    themeToggle.textContent = '🌙'
  }
});

// Modal 
const modal = document.getElementById('project-modal');
const closeBtn = document.querySelector('.close-btn');
document.querySelectorAll('.project-card button').forEach(button => {
  button.addEventListener(
    'click', () => {
      modal.style.display = 'flex';

      document.getElementById('modal-title').textContent = 'Project Details';

      document.getElementById('modal-description').textContent = 'This project was built using HTML, CSS and JavaScript.';
    }
  );
});

closeBtn.addEventListener('click', () => {
  modal.style.display = 'none';
});