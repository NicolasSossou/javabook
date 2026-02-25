// Handle seat click
export function toggleSeat(seat) {
  if (seat.classList.contains("occupied")) {
    return;
  }

  seat.classList.toggle("selected");
}

// Count selected seats
export function getSelectedSeatCount() {
  return document.querySelectorAll(".seat.selected").length;
}

