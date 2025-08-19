import express from "express";
import fetch from "node-fetch";

const router = express.Router();

router.get("/test-whatsapp", async (req, res) => {
  try {
    const response = await fetch(
      `https://graph.facebook.com/v17.0/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`,
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${process.env.WHATSAPP_TOKEN}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          to: "923251625965", // 👈 your own WhatsApp number (with country code)
          type: "text",
          text: { body: "Hello from my CRM 🚀" }
        })
      }
    );

    const data = await response.json();
    console.log("WhatsApp API response:", data);
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

export default router;
