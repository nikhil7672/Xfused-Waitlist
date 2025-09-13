// Date: 13/09/25
// Handles water drop generation + waitlist form interactions

document.addEventListener("DOMContentLoaded", () => {
  const dropContainer = document.getElementById("drops");

  // Generate 10 water drops dynamically
  for (let i = 1; i <= 10; i++) {
    const drop = document.createElement("div");
    drop.classList.add("drop");
    drop.style.left = `${i * 9}%`;
    drop.style.animationDuration = `${4 + Math.random() * 3}s`;
    drop.style.animationDelay = `${Math.random() * 2}s`;
    dropContainer.appendChild(drop);
  }

  // Handle waitlist form submission
  const form = document.getElementById("waitlistForm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("🎉 Thank you for joining the Xfused Waitlist!");
    form.reset();
  });
});
