document.getElementById('contact-form').addEventListener('submit', async function (e) {
  e.preventDefault();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!email || !message) {
    document.getElementById('result').textContent = 'Veuillez remplir tous les champs.';
    return;
  }

  try {
    const response = await fetch('http://127.0.0.1:5000/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, message })
    });

    const data = await response.json();
    if (response.ok) {
      document.getElementById('result').textContent = 'Message envoyé !';
      this.reset();
    } else {
      document.getElementById('result').textContent = data.error || 'Erreur lors de l\'envoi.';
    }
  } catch (error) {
    document.getElementById('result').textContent = 'Erreur lors de l\'envoi.';
  }
});
