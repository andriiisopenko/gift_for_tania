const loginPanel = document.querySelector('#login-panel');
const giftPanel = document.querySelector('#gift-panel');

document.querySelector('#login-form').addEventListener('submit', event => {
  event.preventDefault();
  const username = document.querySelector('#username').value;
  const password = document.querySelector('#password').value;

  if (username !== 'tania' || password !== 'tania') {
    document.querySelector('#login-message').textContent = 'Incorrect username or password.';
    return;
  }

  loginPanel.hidden = true;
  giftPanel.hidden = false;
});

document.querySelector('#answer-form').addEventListener('submit', async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const button = document.querySelector('#answer-button');
  const message = document.querySelector('#answer-message');

  button.disabled = true;
  message.textContent = '';

  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    });
    if (!response.ok) throw new Error(response.status === 429
      ? 'Please wait a moment and try again.'
      : 'Could not send your answer. Please try again.');

    form.reset();
    message.textContent = 'Your answer has been sent.';
  } catch (error) {
    message.textContent = error.message || 'Could not send your answer. Please try again.';
  } finally {
    button.disabled = false;
  }
});
