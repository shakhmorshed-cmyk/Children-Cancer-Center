function handleSubmit(e){
  e.preventDefault();
  const form = e.target;
  const data = Object.fromEntries(new FormData(form).entries());
  alert(`Thanks, ${data.name || 'friend'}! This demo form doesn't send emails on GitHub Pages, but your message was captured in the browser.`);
  form.reset();
  return false;
}

document.addEventListener('DOMContentLoaded', () => {
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
});
