import { NextResponse } from "next/server";
import { sendContactEmail } from "../../libs/services/email";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    await sendContactEmail(body);

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to send email",
      },
      { status: 500 }
    );
  }
}