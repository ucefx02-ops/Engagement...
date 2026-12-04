const rsvpButton = document.getElementById('rsvp-toggle');
const rsvpSection = document.getElementById('rsvp');

rsvpButton.addEventListener('click', () => {
  const isOpening = rsvpSection.hidden;
  rsvpSection.hidden = !isOpening;
  rsvpButton.setAttribute('aria-expanded', String(isOpening));
  rsvpButton.textContent = isOpening ? 'HIDE RSVP DETAILS' : 'RSVP DETAILS';
});
