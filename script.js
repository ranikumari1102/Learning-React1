document.querySelectorAll(".box_button").forEach(button => {
    button.addEventListener("click", function () {
        const movie = this.getAttribute("data-movie");
        const price = this.getAttribute("data-price");

        window.location.href = `book.html?movie=${movie}&price=${price}`;
});
});

//---------header hamburger icon display--------------

  const hamburger = document.getElementById('hamburger');
  const menu = document.querySelector('ul');

  //  Add a click event to the hamburger
  hamburger.addEventListener('click', function() {
    //  Toggle the "active" class on the menu
    menu.classList.toggle('active');
  });



//----BOOK FORM-----

// Function to get URL parameters
function getQueryParam(param) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(param);
}

// On page load, fill movie name and ticket price from URL
window.addEventListener('DOMContentLoaded', () => {
  const movieName = getQueryParam('movie') || '';
  const ticketPrice = getQueryParam('price') || '0';

  document.getElementById('movieName').value = movieName;
  document.getElementById('ticketPrice').value = ticketPrice;

  setupSeatSelection(Number(ticketPrice));
});

// Setup seat selection logic
function setupSeatSelection(pricePerSeat) {
  const seatButtons = document.querySelectorAll('.seat-button');
  const selectedSeatsSpan = document.getElementById('selectedSeats');
  const totalPriceSpan = document.getElementById('totalPrice');

  let selectedSeats = [];

  seatButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const seat = btn.getAttribute('data-seat');

      if (btn.classList.contains('seat-selected')) {
        // Deselect seat
        btn.classList.remove('seat-selected');
        selectedSeats = selectedSeats.filter(s => s !== seat);
      } else {
        // Select seat
        btn.classList.add('seat-selected');
        selectedSeats.push(seat);
      }

      // Update selected seats text or 'None' if empty
      selectedSeatsSpan.textContent = selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None';

      // Update total price
      totalPriceSpan.textContent = selectedSeats.length * pricePerSeat;
    });
  });

  // Confirm booking button handler
  const form = document.getElementById('bookForm');
  form.addEventListener('submit', function(event) {
    event.preventDefault();

    // Validate at least one seat selected
    if (selectedSeats.length === 0) {
      alert('Please select at least one seat.');
      return;
    }

    // Get user inputs
    const userName = document.getElementById('userName').value.trim();
    const userEmail = document.getElementById('userEmail').value.trim();
    const userPhone = document.getElementById('userPhone').value.trim();

    if (!userName || !userEmail || !userPhone) {
      alert('Please fill in all user details.');
      return;
    }

    // Show booking summary message
     alert(`Booking Confirmed! \n name: ${userName} ,\n email:${userEmail}  ,\n number: ${userPhone}\nMovie: ${document.getElementById('movieName').value}\nTickets: ${selectedSeats.join(', ')}\nTotal Price: ₹${selectedSeats.length * pricePerSeat}\n\n enjoy! your movie.`);
    
    // Optionally, reset the form and selections here
    form.reset();
    selectedSeats = [];
    selectedSeatsSpan.textContent = 'None';
    totalPriceSpan.textContent = '0';
    seatButtons.forEach(btn => btn.classList.remove('seat-selected'));
  });
}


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
window.onload = function() {
  filterMovies('adult', document.querySelector('.filter-btn.active'));
}



//-----CONTACT FORM MESSAGE----

document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();  // Prevents page refresh
    alert(` Thank you! Your message has been submitted.
      WE will contact u soon !`);
    
    // Clear form fields after submission
    this.reset();




});











