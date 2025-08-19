import express from "express";

const router = express.Router();

// 1. Verification (GET)
router.get("/whatsapp/webhook", (req, res) => {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode && token === process.env.WHATSAPP_VERIFY_TOKEN) {
    return res.status(200).send(challenge);
  } else {
    return res.sendStatus(403);
  }
});

// 2. Incoming messages (POST)
router.post("/whatsapp/webhook", (req, res) => {
  console.log("Incoming WhatsApp webhook:", JSON.stringify(req.body, null, 2));

  // you can save messages in DB here
  res.sendStatus(200);
});

export default router;
