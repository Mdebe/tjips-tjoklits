import { NextResponse } from "next/server";

export const runtime = "nodejs"; // ✅ IMPORTANT for Vercel (binary support)

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();

    if (!prompt) {
      return NextResponse.json(
        { error: "Prompt is required" },
        { status: 400 }
      );
    }

    const hfToken = process.env.HF_TOKEN;

    if (!hfToken) {
      return NextResponse.json(
        { error: "Missing HuggingFace API token" },
        { status: 500 }
      );
    }

    const response = await fetch(
      "https://router.huggingface.co/hf-inference/models/stabilityai/stable-diffusion-xl-base-1.0",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${hfToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          inputs: prompt,
          options: {
            wait_for_model: true, // ✅ prevents cold start failure
          },
        }),
      }
    );

    // 🔴 Handle API errors properly
    if (!response.ok) {
      const errText = await response.text();
      console.error("HF ERROR:", errText);

      return NextResponse.json(
        { error: errText },
        { status: response.status }
      );
    }

    const contentType = response.headers.get("content-type");

    // ⚠️ HF sometimes returns JSON instead of image
    if (!contentType?.includes("image")) {
      const text = await response.text();
      console.error("NOT IMAGE:", text);

      return NextResponse.json(
        { error: "Model did not return image", details: text },
        { status: 500 }
      );
    }

    const arrayBuffer = await response.arrayBuffer();

    return new NextResponse(arrayBuffer, {
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": "no-store",
      },
    });

  } catch (err: any) {
    console.error("SERVER ERROR:", err);

    return NextResponse.json(
      { error: err.message || "Server error" },
      { status: 500 }
    );
  }
}