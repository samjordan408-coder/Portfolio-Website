const cards = document.querySelectorAll('.card');
const modal = document.getElementById('modal');
const modalText = document.getElementById('modal-text');
const closeBtn = document.querySelector('.close');

// Content for each section
const sections = {
  about: `<h3>About Me</h3>
          <p>I am a passionate developer who loves creating interactive websites and solving problems.</p>`,
  skills: `<h3>Skills</h3>
           <ul>
             <li>HTML, CSS, JavaScript</li>
             <li>React, Vue.js</li>
             <li>Python, Django</li>
             <li>Responsive Design</li>
           </ul>`,
  achievements: `<h3>Achievements</h3>
                 <ul>
                   <li>Won Coding Hackathon 2024</li>
                   <li>Published 3 web apps</li>
                   <li>Certified Front-End Developer</li>
                 </ul>`,
  projects: `<h3>Projects</h3>
             <ul>
               <li>Portfolio Website</li>
               <li>Interactive Game App</li>
               <li>Task Management Tool</li>
             </ul>`
};

// Show modal on card click
cards.forEach(card => {
  card.addEventListener('click', () => {
    const section = card.dataset.section;
    modalText.innerHTML = sections[section];
    modal.style.display = 'flex';
  });
});

// Close modal
closeBtn.addEventListener('click', () => {
  modal.style.display = 'none';
});

// Close modal when clicking outside content
window.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.style.display = 'none';
  }
});
