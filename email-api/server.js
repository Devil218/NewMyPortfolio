const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Email API is running...");
});
// POST API: Receive contact form and send email
app.post('/api/send-email', async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ success: false, error: "All fields are required." });
  }

  try {
    // Configure your Gmail SMTP
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "parmaranand.rushkar@gmail.com",        // <-- Change this
        pass: "dixl zpoe cooc lctw"            // <-- Change this (App Password)
      }
    });

    // Email Content
    const mailOptions = {
      from: email,
      to: "apharij25@gmail.com",            // <-- Where YOU want to receive the message
      subject: `New Contact Message from ${name}`,
      html: `
        <h2>New Portfolio Contact</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `
    };

    await transporter.sendMail(mailOptions);

    res.json({ success: true, message: "Email sent successfully!" });
  } catch (error) {
    console.error("Email error:", error);
    res.status(500).json({ success: false, error: "Failed to send email." });
  }
});


// Start server
app.listen(5000, () => {
  console.log("Email API running on http://localhost:5000");
});

app.get("/", (req, res) => {
  res.send("Email API is running...");
});
