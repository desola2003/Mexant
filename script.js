// Slider + animations (manual: prev/next). Also hamburger toggle and mobile dropdown toggle.

// --- DOM refs
const slides = Array.from(document.querySelectorAll('.slide'));
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const hamburger = document.getElementById('hamburger');
const navList = document.querySelector('#nav-links ul');
const dropdowns = document.querySelectorAll('.dropdown');

// current index
let index = 0;

// Show slide by index, reset previous slide animations and trigger new animations
function showSlide(i){
  // clamp / circular
  index = (i + slides.length) % slides.length;

  // remove active & play from all
  slides.forEach(s => {
    s.classList.remove('active','play');
    // Also clear inline transition styles (safety)
    const heading = s.querySelector('.slide-heading');
    const paragraph = s.querySelector('.slide-paragraph');
    const line = s.querySelector('.line');
    const btns = s.querySelectorAll('.btn');
    if(heading) { 
        heading.style.opacity = ''; 
        heading.style.transform = ''; 
    }
    if(paragraph){ 
        paragraph.style.opacity = ''; 
        paragraph.style.transform = ''; 
    }
    if(line){ 
        line.style.opacity=''; 
        line.style.transform=''; 
    }
    if(btns) btns.forEach(b => { 
        b.style.opacity=''; 
        b.style.transform=''; 
    });
  });

  // show chosen slide (opacity transition is handled by CSS)
  const active = slides[index];
  active.classList.add('active');

  // small delay to ensure reflow then add play to start css animations
  // removing + re-adding ensures animations replay each time
  window.requestAnimationFrame(() => {
    setTimeout(() => active.classList.add('play'), 50);
  });
}

// Prev/Next handlers
prevBtn.addEventListener('click', () => showSlide(index - 1));
nextBtn.addEventListener('click', () => showSlide(index + 1));

// Hamburger toggles nav on mobile
hamburger.addEventListener('click', () => {
  navList.classList.toggle('show');
});


// Initialize first slide animations on load
document.addEventListener('DOMContentLoaded', () => {
  showSlide(0);
});

const buttons = document.querySelectorAll('.tab-btn');
const contents = document.querySelectorAll('.tab-content');
buttons.forEach(btn => {
btn.addEventListener('click', () => {
    // update active button
    buttons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    // hide all content
    contents.forEach(c => c.classList.remove('show'));

    // show the chosen one
    const tabId = btn.getAttribute('data-tab');
    document.getElementById(tabId).classList.add('show');
 });
})

const shifts = document.querySelector('.shifts');
    const shiftItems = document.querySelectorAll('.shift');
    const dots = document.querySelectorAll('.dot');
    let indexes = 1;
    let isTransitioning = false;

    // Clone first and last shift
    const firstClone = shiftItems[0].cloneNode(true);
    const lastClone = shiftItems[shiftItems.length - 1].cloneNode(true);

    shifts.appendChild(firstClone);
    shifts.insertBefore(lastClone, shifts.firstChild);

    const allshifts = document.querySelectorAll('.shift');
    const shiftCount = allshifts.length;

    // Set initial position
    shifts.style.transform = `translateX(-${indexes * 100}%)`;

    // Show a shift
    function showshift(i) {
      if (isTransitioning) return;
      isTransitioning = true;

      indexes = i;
      shifts.style.transition = "transform 0.5s ease-in-out";
      shifts.style.transform = `translateX(-${indexes * 100}%)`;

      // Update dots
      dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === (indexes - 1 + dots.length) % dots.length);
      });
    }

    // Reset to real shifts after clones
    shifts.addEventListener('transitionend', () => {
      if (allshifts[indexes].isEqualNode(firstClone)) {
        shifts.style.transition = "none";
        indexes = 1;
        shifts.style.transform = `translateX(-${indexes * 100}%)`;
      }
      if (allshifts[indexes].isEqualNode(lastClone)) {
        shifts.style.transition = "none";
        indexes = shiftItems.length;
        shifts.style.transform = `translateX(-${indexes * 100}%)`;
      }
      isTransitioning = false;
    });

    // Auto shift
    function showNextshift() {
      showshift(indexes + 1);
    }
    setInterval(showNextshift, 7000);

    // Dots click
    dots.forEach((dot, idx) => {
      dot.addEventListener('click', () => {
        showshift(idx + 1); // +1 because of clone
      });
    });

