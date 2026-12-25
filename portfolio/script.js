const greetingBtn = document.getElementById('greeting-btn');
const greetingBox = document.getElementById('greeting-box');
const contactForm = document.getElementById('contact-form');
const contactStatus = document.getElementById('contact-status');

greetingBtn.addEventListener('click', () => {
  const isShowing = !greetingBox.hidden;

  if (isShowing) {
    greetingBox.hidden = true;
    greetingBtn.textContent = 'Show Welcome Message';
    greetingBtn.setAttribute('aria-expanded', 'false');
    return;
  }

  greetingBox.textContent =
    'Thanks for visiting my portfolio! I am currently learning full-stack web development and open to collaborating on beginner-friendly projects.';
  greetingBox.hidden = false;
  greetingBtn.textContent = 'Hide Welcome Message';
  greetingBtn.setAttribute('aria-expanded', 'true');
});

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!contactForm.checkValidity()) {
    contactForm.reportValidity();
    return;
  }

  const data = new FormData(contactForm);
  const name = String(data.get('visitor_name') ?? '').trim();

  contactStatus.textContent = `Thank you, ${name}! Your message has been received.`;
  contactStatus.hidden = false;
  contactForm.reset();
});
