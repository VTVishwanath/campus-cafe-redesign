// Toggle dark mode
document.getElementById('theme-toggle').addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  const label = document.getElementById('theme-toggle').textContent;
  document.getElementById('theme-toggle').textContent = label === 'Toggle Dark Mode' ? 'Switch to Light Mode' : 'Toggle Dark Mode';
});

// Filter cards by category
document.querySelectorAll('[data-filter]').forEach(btn => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;
    document.querySelectorAll('.card').forEach(card => {
      card.style.display = card.dataset.category === filter ? 'block' : 'none';
    });
    // Highlight active button
    document.querySelectorAll('[data-filter]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

// Handle feedback form submission
document.getElementById('feedback-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.querySelector('input[name="name"]').value.trim();
  const message = document.querySelector('textarea[name="message"]').value.trim();
  if (name && message) {
    document.getElementById('form-status').textContent = 'Thank you! Your feedback was received anonymously.';
  } else {
    document.getElementById('form-status').textContent = 'Please fill in both fields.';
  }
});