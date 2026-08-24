const twilio = require('twilio');

let client = null;

if (
  process.env.TWILIO_ACCOUNT_SID &&
  process.env.TWILIO_ACCOUNT_SID.startsWith('AC') &&
  process.env.TWILIO_AUTH_TOKEN
) {
  client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
}

async function envoyerMessage(destinataire, texte) {
  if (!client) {
    console.warn('Twilio non configuré — message non envoyé:', destinataire, texte);
    return;
  }
  await client.messages.create({
    from: process.env.TWILIO_WHATSAPP_NUMBER,
    to: `whatsapp:${destinataire}`,
    body: texte
  });
}

async function handleIncomingWebhook(req, res) {
  res.status(200).send('<Response></Response>');
}

module.exports = { envoyerMessage, handleIncomingWebhook };