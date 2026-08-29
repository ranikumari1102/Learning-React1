const hamburger = document.getElementById('hamburger');
const menu = document.querySelector('ul');

if (hamburger && menu) {
  hamburger.addEventListener('click', function() {
    menu.classList.toggle('active');
  });
}

// About section increment

const numberEls = document.querySelectorAll(".jar2 .number h3"); // no dot before h3

numberEls.forEach((h3) => {
  const target = parseInt(h3.textContent); // each box remembers its own target
  let count = 0;

  setInterval(function () {
    if (count <= target) {
      count++;
      h3.textContent = `${count}`;
    }
  },30);
});

// Function to get URL parameters
function getQueryParam(param) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(param);
}

window.addEventListener('DOMContentLoaded', () => {
  const movieName = getQueryParam('movie') || '';
  const ticketPrice = getQueryParam('price') || '0';

  const movieInput = document.getElementById('movieName');
  const priceInput = document.getElementById('ticketPrice');
  const totalPriceSpan = document.getElementById('totalPrice');
  const selectedSeatsSpan = document.getElementById('selectedSeats');
  const seatsInput = document.getElementById('selected-seats');

  movieInput.value = movieName;
  priceInput.value = ticketPrice;

  const seatButtons = document.querySelectorAll('.seat-button');
  let selectedSeats = [];

  // Click event for each seat
  seatButtons.forEach(btn => {
    btn.addEventListener('click', (event) => {
      event.preventDefault(); // Prevent any default behavior

      const seat = btn.getAttribute('data-seat');
      if (!seat) return;

      if (btn.classList.contains('seat-selected')) {
        btn.classList.remove('seat-selected');
        selectedSeats = selectedSeats.filter(s => s !== seat);
      } else {
        btn.classList.add('seat-selected');
        selectedSeats.push(seat);
      }

      // Update display
      selectedSeatsSpan.textContent = selectedSeats.length ? selectedSeats.join(', ') : 'None';
      totalPriceSpan.textContent = selectedSeats.length * parseFloat(ticketPrice || 0);
      seatsInput.value = selectedSeats.join(',');
    });
  });

  // Initialize display on load
  selectedSeatsSpan.textContent = selectedSeats.length ? selectedSeats.join(', ') : 'None';
  totalPriceSpan.textContent = selectedSeats.length * parseFloat(ticketPrice || 0);

  // Form submit validation
  const form = document.getElementById('bookForm');
  if (form) {
    form.addEventListener('submit', function(event) {
      if (selectedSeats.length === 0) {
        alert('Please select at least one seat.');
        event.preventDefault();
      }
    });
  }
});





//----MOVIES DISPLAY------


function filterMovies(category, btn) {
  // Activate clicked category button
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  // Show 6 movies for the selected category
  document.querySelectorAll('.movie-card').forEach(card => {
    card.style.display = (card.classList.contains(category)) ? 'flex' : 'none';
  });
}
// Show "Adult" by default on page load
window.onload = function () {
  filterMovies('adult', document.querySelector('.filter-btn.active'));
}




const contactFormEl = document.getElementById("contactForm");
if (contactFormEl) {
  contactFormEl.addEventListener("submit", function () {
    alert("Thank you! Your message has been submitted.");
  });
}




// SMOOTH PAGE TRANSITIONS
(function () {
  const EXIT_DELAY = 300;

  function isNavigableInternalLink(link) {
    const href = link.getAttribute('href');
    if (!href) return false;
    if (href.startsWith('#')) return false;
    if (href.startsWith('mailto:') || href.startsWith('tel:')) return false;
    if (href.startsWith('javascript:')) return false;
    if (link.target === '_blank') return false;
    try {
      const url = new URL(href, window.location.href);
      if (url.origin !== window.location.origin) return false;
    } catch (e) { return false; }
    return true;
  }

  document.addEventListener('click', function (e) {
    const link = e.target.closest('a[href]');
    if (!link || !isNavigableInternalLink(link)) return;
    e.preventDefault();
    const destination = link.href;
    document.body.classList.add('page-exit');
    setTimeout(function () { window.location.href = destination; }, EXIT_DELAY);
  });


 })();

// STAGGERED CONTENT REVEAL
(function () {
  const selectors = [
    '.box', '.movie', '.movie-card', '.jar', '.jar2', '.number',
    '.showing h1', '.release', '.approach .left section', '.contact',
    '.ticket-card', '.form-container', '.signup-container', '.book-card'
  ];
  const targets = document.querySelectorAll(selectors.join(','));
  if (!targets.length) return;

  targets.forEach(el => el.classList.add('reveal-init'));

  if (!('IntersectionObserver' in window)) {
    targets.forEach(el => el.classList.add('reveal-active'));
    return;
  }

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry, i) {
      if (entry.isIntersecting) {
        setTimeout(function () { entry.target.classList.add('reveal-active'); }, i * 90);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  targets.forEach(el => observer.observe(el));
})();













