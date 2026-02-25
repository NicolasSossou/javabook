import { loadMovies } from "./movieService.js";
import { toggleSeat, getSelectedSeatCount } from "./seatManager.js";

const movieSelect = document.getElementById("movie");
const seats = document.querySelectorAll(".seat");
const count = document.getElementById("count");
const total = document.getElementById("total");

let ticketPrice = 0;

// Start app
async function init() {
  const movies = await loadMovies();

  movies.forEach((movie) => {
    const option = document.createElement("option");
    option.textContent = movie.name;
    option.value = movie.price;
    movieSelect.appendChild(option);
  });

  ticketPrice = Number(movieSelect.value);
  updateText();
}

init();

// Movie change
movieSelect.addEventListener("change", (e) => {
  ticketPrice = Number(e.target.value);
  updateText();
});

// Seat click
seats.forEach((seat) => {
  seat.addEventListener("click", () => {
    toggleSeat(seat);
    updateText();
  });
});

function updateText() {
  const selectedSeats = getSelectedSeatCount();
  count.textContent = selectedSeats;
  total.textContent = selectedSeats * ticketPrice;
}
