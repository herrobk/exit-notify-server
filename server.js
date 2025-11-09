const express = require("express");
const axios = require("axios");

const app = express();
const PORT = process.env.PORT || 3000;

// Remplace par ton propre bot token et chat_id Telegram
const TELEGRAM_BOT_TOKEN = "8410030581:AAEzz8zbPWkaYnETL-KOPQ86XlwtI6T6cec";
const TELEGRAM_CHAT_ID = "1075459095";

app.use(express.json()); // Pour parser application/json

app.post("/api/exit-notify", async (req, res) => {
  try {
    const visitorData = req.body;

    console.log("Notification reçue:", visitorData);

    // Construire le message à envoyer à Telegram
    const message = `
🚪 *Notification de sortie* 🚪

IP: ${visitorData.ip || "Inconnu"}
Localisation: ${visitorData.location || "Inconnu"}
Système: ${visitorData.systemInfo || "Inconnu"}
Fuseau horaire: ${visitorData.timezone || "Inconnu"}
Domaine: ${visitorData.domainName || "Inconnu"}
`;

    // Envoyer message au bot Telegram
    const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
    await axios.post(url, {
      chat_id: TELEGRAM_CHAT_ID,
      text: message,
      parse_mode: "Markdown"
    });

    res.status(200).json({ success: true, message: "Notification envoyée" });
  } catch (error) {
    console.error("Erreur lors de l'envoi de la notification:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});
