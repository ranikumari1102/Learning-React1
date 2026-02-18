
document.addEventListener("DOMContentLoaded", () => {
    const categorySelect = document.getElementById('category');
    const movieSelect = document.getElementById('movie');
    const seatGrid = document.getElementById('seatGrid');
    const priceDisplay = document.getElementById('price');
    const seatCountDisplay = document.getElementById('seatCount');
    const proceedBtn = document.getElementById('proceedBtn');
    const userNameInput = document.getElementById('userName');

    let selectedSeats = [];

    const moviesByCategory = {
        now: [
            { name: "shaitaan", price: 200 },
            { name: "jawan", price: 190 },
            { name: "Mission-Impossible-final-reckoning", price: 230 },
            { name: "fighter", price: 240 },
            { name: "conjuring 3", price: 250 }
        ],
        new: [
            { name: "Metro in dino", price: 240 },
            { name: "Housefull-5", price: 230 },
            { name: "Raid 2", price: 210 },
            { name: "Sitaare-Zameen-Par", price: 200 },
            { name: "war 2", price: 250 }
        ],
        adult: [
            { name: "CHUP", price: 220 },
            { name: "DHADAK 2", price: 250 },
            { name: "BLURR", price: 210 },
            { name: "SALAAR", price: 240 },
            { name: "JIGRA", price: 280 },
            { name: "YODHA", price: 300 }
        ],
        horror: [
            { name: "BHOOT", price: 220 },
            { name: "MAA", price: 250 },
            { name: "CHHORII-2", price: 210 },
            { name: "PARI", price: 240 },
            { name: "BULBUL", price: 280 },
            { name: "VICIOUS", price: 300 }
        ],
        children: [
            { name: "BFG", price: 120 },
            { name: "MUFASA", price: 150 },
            { name: "ZOOTOPIA-2", price: 180 },
            { name: "STUARAT CAT", price: 100 },
            { name: "TAARE ZAMEEN PAR", price: 170 },
            { name: "BHOOTHNATH", price: 170 }
        ],
        telugu: [
            { name: "RRR", price: 200 },
            { name: "COOLIE", price: 250 },
            { name: "RAJA SAHAB", price: 200 },
            { name: "SITARAMAN", price: 250 },
            { name: "HII NAANA", price: 200 },
            { name: "MIRAI", price: 250 }
        ],
        gujarati: [
            { name: "3 EKKA", price: 300 },
            { name: "BHRAM", price: 200 },
            { name: "MAHARANI", price: 220 },
            { name: "RAKTBEEJ", price: 290 },
            { name: "DEDA", price: 210 },
            { name: "UMBAROO", price: 230 }
        ]
    };

    function populateMovies() {
        let category = categorySelect.value;
        movieSelect.innerHTML = '<option value="" disabled selected>Choose Movie</option>';
        if (!category || !moviesByCategory[category]) return;

        moviesByCategory[category].forEach(movie => {
            let option = document.createElement('option');
            option.value = movie.name;
            option.textContent = `${movie.name} (₹${movie.price})`;
            movieSelect.appendChild(option);
        });
    }

    function renderSeats() {
        const seatMap = [
            { label: 'A1', booked: false },
            { label: 'A2', booked: false },
            { label: 'A3', booked: true },
            { label: 'A4', booked: false },
            { label: 'A5', booked: false },
            { label: 'B1', booked: false },
            { label: 'B2', booked: false },
            { label: 'B3', booked: true },
            { label: 'B4', booked: false },
            { label: 'B5', booked: false },
            { label: 'C1', booked: false },
            { label: 'C2', booked: false },
            { label: 'C3', booked: false },
            { label: 'C4', booked: false },
            { label: 'C5', booked: false },
        ];
        seatGrid.innerHTML = '';
        seatMap.forEach(seat => {
            let div = document.createElement('div');
            div.className = 'seat ' + (seat.booked ? 'booked' : 'available');
            div.textContent = seat.label;
            div.onclick = () => {
                if (seat.booked) return;
                if (selectedSeats.includes(seat.label)) {
                    selectedSeats = selectedSeats.filter(s => s !== seat.label);
                    div.classList.remove('selected');
                } else {
                    selectedSeats.push(seat.label);
                    div.classList.add('selected');
                }
                seatCountDisplay.textContent = selectedSeats.length;
                updatePrice();
            };
            seatGrid.appendChild(div);
        });
    }

    function getSelectedMoviePrice() {
        let category = categorySelect.value;
        let movieName = movieSelect.value;
        if (!category || !moviesByCategory[category]) return 0;
        let movieObj = moviesByCategory[category].find(m => m.name === movieName);
        return movieObj ? movieObj.price : 0;
    }

    function updatePrice() {
        let total = selectedSeats.length * getSelectedMoviePrice();
        priceDisplay.textContent = '₹' + total;
    }

    categorySelect.addEventListener('change', () => {
        populateMovies();
        selectedSeats = [];
        renderSeats();
        seatCountDisplay.textContent = 0;
        updatePrice();
    });

    movieSelect.addEventListener('change', updatePrice);

    proceedBtn.addEventListener('click', () => {
        let userName = userNameInput.value.trim();
        if (!userName) return alert("Please enter your name");
        if (selectedSeats.length === 0) return alert("Select at least one seat!");
        alert(`Booking confirmed for ${userName}
Seats: ${selectedSeats.join(', ')}
Total: ₹${getSelectedMoviePrice() * selectedSeats.length} 
Have a nice movie time! Enjoy your show`);
    });

    // On page load: Set default category and populate movies
    categorySelect.value = 'now';
    populateMovies();
    selectedSeats = [];
    renderSeats();
    seatCountDisplay.textContent = 0;
    updatePrice();
});