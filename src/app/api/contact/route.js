import nodemailer from "nodemailer";

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, email, phone, message } = body;

    if (!name || !email || !phone || !message) {
      return Response.json({ success: false, message: "Missing fields" });
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: 465,
      secure: true,
      auth: {
        user: process.env.SMTP_EMAIL,
        pass: process.env.SMTP_PASSWORD,
      },
      tls: {
        rejectUnauthorized: false,
      },
    });

    const htmlTemplate = `
    <div style="font-family:Arial;background:#f4f4f4;padding:40px">
      <div style="max-width:700px;margin:auto;background:white;border-radius:6px;overflow:hidden">

        <!-- HEADER -->
        <div style="background:linear-gradient(135deg,#0A2A4A,#2C7CB0);padding:20px;color:white;text-align:center">
          <h2 style="margin:0">New Contact Message</h2>
          <p style="margin:5px 0 0;font-size:13px;opacity:0.9">Your Website Contact Form</p>
        </div>

        <!-- BODY -->
        <div style="padding:30px">
          <table style="width:100%;border-collapse:collapse">

            <tr>
              <td style="padding:10px;font-weight:bold;color:#0A2A4A;width:150px">Name</td>
              <td style="padding:10px">${name}</td>
            </tr>

            <tr>
              <td style="padding:10px;font-weight:bold;color:#0A2A4A">Email</td>
              <td style="padding:10px">${email}</td>
            </tr>

            <tr>
              <td style="padding:10px;font-weight:bold;color:#0A2A4A">Phone</td>
              <td style="padding:10px">${phone}</td>
            </tr>

          </table>

          <div style="margin-top:20px">
            <h4 style="color:#0A2A4A">Message</h4>
            <p style="background:#f9f9f9;padding:15px;border-left:4px solid #2C7CB0">
              ${message}
            </p>
          </div>
        </div>

        <!-- FOOTER -->
        <div style="background:#f4f4f4;padding:15px;text-align:center;font-size:12px;color:#777">
          © Your Company
        </div>

      </div>
    </div>
    `;

    const info = await transporter.sendMail({
      from: `"MAYA FISH FIRM" <${process.env.SMTP_EMAIL}>`,
      to: process.env.CLIENT_EMAIL,
      replyTo: email,
      subject: `New Enquiry from ${name} -- Maya Fish Firm`,
      html: htmlTemplate,
    });

    console.log("MAIL SENT:", info);

    return Response.json({ success: true });
  } catch (error) {
    console.log(error);
    return Response.json({ success: false });
  }
}
