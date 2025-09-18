const express = require("express");
const nodemailer = require("nodemailer");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(bodyParser.json());
app.use(cors());

// Route for handling contact form
app.post("/send", async (req, res) => {
  const { name, email, phone, subject, message } = req.body;

  try {
    // Setup transporter (use Gmail or SMTP provider)
    let transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "yogeshsoni61881@gmail.com", // replace with your Gmail
        pass: "bdgt sfrn euio kzau",   // use App Password (not real password)
      },
    });

    // Email options (now includes phone)
    let mailOptions = {
      from: email,
      to: "yogeshsoni6188@gmail.com", // where you want to receive messages
      subject: subject,
      text: `📩 New Contact Form Submission\n\n` +
            `👤 Name: ${name}\n` +
            `📧 Email: ${email}\n` +
            `📞 Phone: ${phone || "Not provided"}\n\n` +
            `💬 Message:\n${message}`,
    };

    // Send email
    await transporter.sendMail(mailOptions);
    res.json({ success: true, message: "Email sent successfully!" });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Error sending email." });
  }
});


const PORT = 5000;
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
