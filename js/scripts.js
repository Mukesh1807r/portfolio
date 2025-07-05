// Example: Show alert on button click
document.addEventListener('DOMContentLoaded', () => {
  const projectBtn = document.querySelector('.btn');
  if (projectBtn) {
    projectBtn.addEventListener('click', () => {
      alert('Redirecting to projects...');
    });
  }
});
