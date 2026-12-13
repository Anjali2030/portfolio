
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    // 1. Check environment variables
    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !supabaseKey) {
      console.error("Supabase environment variables are missing.");

      return NextResponse.json(
        { success: false, message: "Server configuration error." },
        { status: 500 }
      );
    }

    // 2. Create Supabase connection
    const supabase = createClient(supabaseUrl, supabaseKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    });

    // 3. Get form data
    const { name, email, message } = await request.json();

    // 4. Validate input
    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof message !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !message.trim()
    ) {
      return NextResponse.json(
        { success: false, message: "Please fill all fields." },
        { status: 400 }
      );
    }

    if (
      name.length > 100 ||
      email.length > 255 ||
      message.length > 5000
    ) {
      return NextResponse.json(
        { success: false, message: "Input is too long." },
        { status: 400 }
      );
    }

    // 5. Insert data into Supabase
    const { data, error } = await supabase
      .from("contact_messages")
      .insert({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        message: message.trim(),
      })
      .select("id")
      .single();

    // 6. Handle database error
    if (error) {
      console.error("SUPABASE INSERT ERROR:", error);

      return NextResponse.json(
        {
          success: false,
          message: "Unable to save your message. Please try again.",
        },
        { status: 500 }
      );
    }

    // 7. Success response
    console.log("Contact message saved successfully:", data.id);

    return NextResponse.json({
      success: true,
      message: "Your message has been saved successfully!",
    });

  } catch (error) {
    console.error("CONTACT API ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong. Please try again.",
      },
      { status: 500 }
    );
  }
}
