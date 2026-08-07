import nodemailer from "nodemailer";

const parseBool = (value) => String(value).toLowerCase() === "true";

const buildSmtpConfig = () => ({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 587),
  secure: parseBool(process.env.SMTP_SECURE || "false"),
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  },
  pool: parseBool(process.env.SMTP_POOL || "true"),
  connectionTimeout: Number(process.env.SMTP_CONNECTION_TIMEOUT || 10000),
  greetingTimeout: Number(process.env.SMTP_GREETING_TIMEOUT || 10000),
  socketTimeout: Number(process.env.SMTP_SOCKET_TIMEOUT || 15000)
});

let cachedTransporter = null;
let cachedConfigSignature = "";

const getTransporter = () => {
  const smtpConfig = buildSmtpConfig();
  const signature = JSON.stringify({
    host: smtpConfig.host,
    port: smtpConfig.port,
    secure: smtpConfig.secure,
    user: smtpConfig.auth.user,
    pool: smtpConfig.pool,
    connectionTimeout: smtpConfig.connectionTimeout,
    greetingTimeout: smtpConfig.greetingTimeout,
    socketTimeout: smtpConfig.socketTimeout
  });

  if (!cachedTransporter || cachedConfigSignature !== signature) {
    cachedTransporter = nodemailer.createTransport(smtpConfig);
    cachedConfigSignature = signature;
  }

  return cachedTransporter;
};

const sendMail = async ({ to, subject, text, html }) => {
  const smtpConfig = buildSmtpConfig();

  if (!smtpConfig.host || !smtpConfig.auth.user || !smtpConfig.auth.pass) {
    throw new Error("SMTP configuration is missing");
  }

  const transporter = getTransporter();
  const from = process.env.SMTP_FROM || smtpConfig.auth.user;
  const sendTimeoutMs = Number(process.env.SMTP_SEND_TIMEOUT || 15000);

  const sendPromise = transporter.sendMail({
    from,
    to,
    subject,
    text,
    html
  });

  if (!Number.isFinite(sendTimeoutMs) || sendTimeoutMs <= 0) {
    return sendPromise;
  }

  return Promise.race([
    sendPromise,
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error("SMTP send timed out")), sendTimeoutMs)
    )
  ]);
};

export { sendMail };
