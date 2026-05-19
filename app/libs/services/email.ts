import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

interface SendEmailProps {
  name: string;
  phone: string;
  email?: string;
  company?: string;
  source: string;
  message: string;
}

export async function sendContactEmail(data: SendEmailProps) {
  return resend.emails.send({
    from: "onboarding@resend.dev",
    to: "sagarsahil520@gmail.com",
    subject: `New Enquiry from ${data.name}`,

    html: `
      <h2>New Product Enquiry</h2>

      <p><strong>Name:</strong> ${data.name}</p>
      <p><strong>Phone:</strong> ${data.phone}</p>
      <p><strong>Email:</strong> ${data.email || "N/A"}</p>
      <p><strong>Company:</strong> ${data.company || "N/A"}</p>
      <p><strong>Source:</strong> ${data.source}</p>

      <hr />

      <p><strong>Message:</strong></p>
      <p>${data.message}</p>
    `,
  });
}