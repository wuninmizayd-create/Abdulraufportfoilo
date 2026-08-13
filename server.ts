import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';
import { createServer as createViteServer } from 'vite';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Health Check
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // API Send Email Route
  app.post('/api/send-email', async (req, res) => {
    try {
      const { fullName, email, phone, businessName, subject, message } = req.body;

      if (!fullName || !email || !subject || !message) {
        return res.status(400).json({
          error: 'Missing required fields: fullName, email, subject, and message are required.',
        });
      }

      const recipient = process.env.RECIPIENT_EMAIL || 'wuninmizayd@gmail.com';
      const web3FormsKey = req.body.web3FormsAccessKey || process.env.WEB3FORMS_ACCESS_KEY || process.env.VITE_WEB3FORMS_ACCESS_KEY || 'baf85de4-58a6-4433-a945-e50f58646c31';
      const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com';
      const smtpPort = parseInt(process.env.SMTP_PORT || '587', 10);
      const smtpUser = process.env.SMTP_USER || process.env.GMAIL_USER;
      const smtpPass = process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD;

      const emailSubject = `[Website Lead] ${subject} - ${fullName}`;
      const emailBodyText = `
New message received from your website portfolio!

Sender Details:
- Name: ${fullName}
- Email: ${email}
- Phone: ${phone || 'Not provided'}
- Business Name: ${businessName || 'N/A'}

Service Needed: ${subject}

Message:
${message}

---
Sent via Abdul-Rauf Tech Hub Portfolio Contact Form
      `.trim();

      const emailBodyHtml = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #0f172a; color: #f8fafc; padding: 24px; border-radius: 16px; border: 1px solid #1e293b;">
          <div style="border-bottom: 2px solid #3b82f6; padding-bottom: 12px; margin-bottom: 20px;">
            <h2 style="color: #f59e0b; margin: 0; font-size: 20px;">New Website Contact Message</h2>
            <p style="color: #94a3b8; margin: 4px 0 0 0; font-size: 13px;">Abdul-Rauf Tech Hub Portfolio Lead</p>
          </div>

          <div style="background-color: #1e293b; padding: 16px; border-radius: 12px; margin-bottom: 20px;">
            <h3 style="color: #60a5fa; margin-top: 0; font-size: 15px;">Sender Details</h3>
            <p style="margin: 6px 0;"><strong>Full Name:</strong> ${fullName}</p>
            <p style="margin: 6px 0;"><strong>Email Address:</strong> <a href="mailto:${email}" style="color: #f59e0b; text-decoration: none;">${email}</a></p>
            <p style="margin: 6px 0;"><strong>Phone Number:</strong> ${phone || 'Not provided'}</p>
            <p style="margin: 6px 0;"><strong>Business Name:</strong> ${businessName || 'N/A'}</p>
            <p style="margin: 6px 0;"><strong>Service Requested:</strong> <span style="background-color: #3b82f6; color: white; padding: 2px 8px; border-radius: 6px; font-size: 12px;">${subject}</span></p>
          </div>

          <div style="background-color: #020617; padding: 16px; border-radius: 12px; border: 1px solid #334155;">
            <h3 style="color: #f59e0b; margin-top: 0; font-size: 15px;">Message Content</h3>
            <p style="white-space: pre-wrap; line-height: 1.6; color: #e2e8f0; margin: 0;">${message}</p>
          </div>

          <div style="margin-top: 24px; padding-top: 16px; border-top: 1px solid #1e293b; text-align: center; color: #64748b; font-size: 12px;">
            <p>You can reply directly to this email to contact <strong>${fullName}</strong> (${email}).</p>
          </div>
        </div>
      `;

      // Construct mailto URL for direct fallback client trigger
      const mailtoSubject = encodeURIComponent(emailSubject);
      const mailtoBody = encodeURIComponent(emailBodyText);
      const mailtoUrl = `mailto:${recipient}?subject=${mailtoSubject}&body=${mailtoBody}`;

      // Construct WhatsApp URL
      const waText = encodeURIComponent(`Hi Abdul-Rauf, my name is ${fullName}. Service required: ${subject}. Message: ${message}`);
      const whatsappUrl = `https://wa.me/233558242333?text=${waText}`;

      let sentVia = 'logged';

      // 1. Try Web3Forms if Key Available
      if (web3FormsKey) {
        try {
          const w3fRes = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify({
              access_key: web3FormsKey,
              name: fullName,
              email: email,
              phone: phone || 'N/A',
              business_name: businessName || 'N/A',
              subject: `[Abdul-Rauf Tech Hub] ${subject} - ${fullName}`,
              message: message,
              from_name: 'Abdul-Rauf Tech Hub Portfolio'
            })
          });

          const w3fData = await w3fRes.json();
          if (w3fData.success) {
            sentVia = 'web3forms';
            console.log(`[Web3Forms Success] Delivered message directly to inbox using Web3Forms.`);
          }
        } catch (w3fErr: any) {
          console.error('[Web3Forms Error]:', w3fErr.message);
        }
      }

      // 2. Try SMTP if Web3Forms was not used or failed
      if (sentVia === 'logged' && smtpUser && smtpPass) {
        try {
          const transporter = nodemailer.createTransport({
            host: smtpHost,
            port: smtpPort,
            secure: smtpPort === 465,
            auth: {
              user: smtpUser,
              pass: smtpPass,
            },
          });

          await transporter.sendMail({
            from: `"${fullName} via Portfolio" <${smtpUser}>`,
            replyTo: email,
            to: recipient,
            subject: emailSubject,
            text: emailBodyText,
            html: emailBodyHtml,
          });

          sentVia = 'smtp';
          console.log(`[Email Success] Sent email from ${email} to ${recipient} via SMTP.`);
        } catch (smtpErr: any) {
          console.error('[SMTP Error] Failed to send email via SMTP, falling back:', smtpErr.message);
        }
      } else {
        console.log(`[Email Logged] Message received for ${recipient}. Add SMTP_USER and SMTP_PASS in .env to send live SMTP emails.`);
      }

      return res.json({
        success: true,
        sentVia,
        recipient,
        mailtoUrl,
        whatsappUrl,
        message: sentVia === 'smtp'
          ? `Your message was delivered directly to ${recipient}.`
          : `Your message was recorded for ${recipient}. You can also launch your email client with 1-click!`,
      });
    } catch (err: any) {
      console.error('[Server Email Error]:', err);
      return res.status(500).json({
        error: 'Server failed to process the message.',
        details: err?.message || 'Unknown error',
      });
    }
  });

  // Vite Middleware in dev vs Static serving in production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Abdul-Rauf Tech Hub Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
