require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// Stockage dans un fichier (messages.json)
const saveMessage = (data) => {
  const file = path.join(__dirname, 'messages.json');
  let messages = [];
  if (fs.existsSync(file)) {
    messages = JSON.parse(fs.readFileSync(file, 'utf8'));
  }
  messages.push({ ...data, date: new Date().toISOString() });
  fs.writeFileSync(file, JSON.stringify(messages, null, 2));
};

// Route POST pour le formulaire de contact
app.post('/api/contact', async (req, res) => {
  const { email, message } = req.body;
  if (!email || !message) {
    return res.status(400).json({ error: 'Tous les champs sont requis.' });
  }

  // Stocker le message côté serveur
  saveMessage({ email, message });

  // Configurer Nodemailer (envoi d'email à l'admin et à l'utilisateur)
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER, // dans .env
      pass: process.env.EMAIL_PASS  // dans .env (mot de passe d’application)
    }
  });

  // Email à l'admin
  const mailOptionsAdmin = {
    from: process.env.EMAIL_USER,
    to: process.env.EMAIL_USER,
    subject: 'Nouveau message du formulaire de contact',
    html: `<p><b>Email:</b> ${email}</p><p><b>Message:</b> ${message}</p>`
  };

  // Email de confirmation à l'utilisateur
  const mailOptionsUser = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: 'Confirmation de réception',
    html: `<p>Merci pour votre message ! Nous avons bien reçu votre demande.</p>`
  };

  try {
    await transporter.sendMail(mailOptionsAdmin);
    await transporter.sendMail(mailOptionsUser);
    res.status(200).json({ success: true, message: 'Message envoyé avec succès.' });
  } catch (err) {
    res.status(500).json({ error: 'Erreur lors de l\'envoi de l\'email.' });
  }
});

app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
