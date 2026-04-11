import { NextResponse } from "next/server";

export const runtime = "nodejs";

/* ---------------- HF IMAGE GENERATION ---------------- */
async function generateWithHF(prompt: string, token?: string) {
  if (!token) throw new Error("Missing Hugging Face API key");

  const model = "black-forest-labs/FLUX.1-schnell";

  try {
    const res = await fetch(
      `https://router.huggingface.co/hf-inference/models/${model}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          inputs: `${prompt}, ultra realistic cake, bakery photography, soft lighting, highly detailed`,
        }),
      }
    );

    const contentType = res.headers.get("content-type") || "";

    if (contentType.includes("application/json")) {
      const err = await res.json();
      console.warn("HF error:", err);
      return null;
    }

    if (!res.ok) {
      const text = await res.text();
      console.warn("HF failed:", text);
      return null;
    }

    if (contentType.includes("image")) {
      const buffer = await res.arrayBuffer();
      if (!buffer || buffer.byteLength < 1000) return null;
      return buffer;
    }

    return null;
  } catch (err) {
    console.warn("HF crash:", err);
    return null;
  }
}

/* ---------------- REQUIRED NEXT.JS EXPORT ---------------- */
export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();

    if (!prompt) {
      return NextResponse.json(
        { error: "Prompt is required" },
        { status: 400 }
      );
    }

    const HF_TOKEN = process.env.HF_API_KEY;

    console.log("HF key loaded:", !!HF_TOKEN);

    const image = await generateWithHF(prompt, HF_TOKEN);

    if (image) {
      return new NextResponse(image, {
        headers: {
          "Content-Type": "image/png",
          "Cache-Control": "no-store",
        },
      });
    }

    return NextResponse.json(
      {
        error: "Failed to generate image",
      },
      { status: 500 }
    );
  } catch (err: any) {
    console.error(err);

    return NextResponse.json(
      {
        error: err.message || "Server error",
      },
      { status: 500 }
    );
  }
}