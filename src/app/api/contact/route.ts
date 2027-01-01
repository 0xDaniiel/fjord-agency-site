import { Resend } from "resend";
import { NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { name, email, service, message } = await req.json();

    const serviceLabels: Record<string, string> = {
      "web-development": "Hemsida / landningssida",
      "app-development": "Leadhantering & CRM",
      "digital-ads": "Annonsering",
      "not-sure": "Vet inte ännu",
    };
    const serviceLabel = serviceLabels[service] ?? service;

    await resend.emails.send({
      from: "Fjord Website <onboarding@resend.dev>",
      to: "dannydotdev@gmail.com",
      replyTo: email,
      subject: `Ny förfrågan från ${name}: ${serviceLabel}`,
      text: `Namn: ${name}\nE-post: ${email}\nTjänst: ${serviceLabel}\n\nMeddelande:\n${message}`,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to send message" },
      { status: 500 },
    );
  }
}
