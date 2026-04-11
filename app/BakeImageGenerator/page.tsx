"use client";

import { useState } from "react";
import { buildCakePrompt } from "@/lib/ai";
import { uploadImageToSupabase } from "@/lib/upload";

export default function BakeImageGenerator() {
  const [prompt, setPrompt] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const whatsappNumber = "27829229081";

  const generate = async () => {
    if (!prompt.trim()) return;

    setLoading(true);
    setError("");
    setImage(null);

    try {
      const finalPrompt = buildCakePrompt(prompt)
        .replace(/\n/g, " ")
        .replace(/\s+/g, " ")
        .trim();

      const res = await fetch("/api/generate-cake", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt: finalPrompt }),
      });

      // ❌ HARD ERROR HANDLING
      if (!res.ok) {
        let message = "Image generation failed";

        const contentType = res.headers.get("content-type") || "";

        try {
          if (contentType.includes("application/json")) {
            const err = await res.json();
            message = err?.error || err?.details || message;
          } else {
            const text = await res.text();
            if (text) message = text;
          }
        } catch {
          message = `Server error (${res.status})`;
        }

        throw new Error(message);
      }

      // 🖼 Get image blob
      const blob = await res.blob();

      if (!blob || blob.size < 1000) {
        throw new Error("Generated image is empty or invalid");
      }

      // 🧠 STEP 1: preview (local blob OK)
      const previewUrl = URL.createObjectURL(blob);
      setImage(previewUrl);

      // ☁️ STEP 2: upload to Supabase
      const publicUrl = await uploadImageToSupabase(blob);

      // 🔥 STEP 3: replace with REAL permanent URL
      setImage(publicUrl);

    } catch (err: any) {
      setError(err.message || "Failed to generate image");
    } finally {
      setLoading(false);
    }
  };

  const downloadImage = async () => {
    if (!image) return;

    const a = document.createElement("a");
    a.href = image;
    a.download = "tjips-cake-design.png";
    a.click();
  };

  const orderThisDesign = () => {
    if (!image || !prompt) return;

    const message = `
🍰 NEW CAKE ORDER REQUEST

📌 Cake Idea:
${prompt}

🎂 AI Generated Design:
${image}

🇿🇦 Please confirm pricing and availability.

— Tjips & Tjoklits AI Bakery
    `;

    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <div className="min-h-screen bg-[#fffaf5]">

      <div className="text-center py-10 px-6">
        <h2 className="text-4xl font-extrabold text-gray-800">
          AI Cake Generator 🎂
        </h2>

        <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
          Describe your dream cake and generate bakery visuals with AI.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 px-6 pb-10">

        {/* INPUT */}
        <div className="bg-white p-6 rounded-2xl shadow border">

          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g. luxury wedding cake with gold roses"
            className="w-full border rounded-xl p-4 h-40"
          />

          <button
            onClick={generate}
            className="mt-4 w-full bg-pink-500 text-white py-3 rounded-xl font-semibold"
          >
            {loading ? "Baking..." : "Generate Cake"}
          </button>

          {error && (
            <p className="text-red-500 text-sm mt-3">{error}</p>
          )}
        </div>

        {/* PREVIEW */}
        <div className="bg-white p-6 rounded-2xl shadow border flex flex-col">

          <div className="flex-1 flex items-center justify-center min-h-[350px]">

            {loading && (
              <p className="text-pink-500 animate-pulse">
                Baking your AI cake 🎂
              </p>
            )}

            {!loading && !image && (
              <p className="text-gray-400">
                Your cake will appear here
              </p>
            )}

            {image && (
              <img
                src={image}
                className="rounded-xl max-h-[400px] object-contain"
              />
            )}

          </div>

          {image && (
            <div className="mt-4 grid grid-cols-3 gap-3">

              <button onClick={downloadImage} className="bg-black text-white py-2 rounded-xl">
                Download
              </button>

              <button onClick={generate} className="bg-pink-500 text-white py-2 rounded-xl">
                Regenerate
              </button>

              <button onClick={orderThisDesign} className="bg-green-600 text-white py-2 rounded-xl">
                Order
              </button>

            </div>
          )}

        </div>
      </div>

      <div className="text-center text-xs text-gray-400 pb-8">
        © 2026 Tjips & Tjoklits AI Bakery
      </div>

    </div>
  );
}