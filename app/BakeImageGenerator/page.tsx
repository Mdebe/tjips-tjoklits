"use client";

import { useState } from "react";
import { buildCakePrompt } from "@/lib/ai";

export default function BakeImageGenerator() {
  const [prompt, setPrompt] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const whatsappNumber = "0829229081";

  // 🧠 Generate AI Image
  const generate = async () => {
    if (!prompt.trim()) return;

    setLoading(true);
    setError("");
    setImage(null);

    try {
      const finalPrompt = buildCakePrompt(prompt);

      const res = await fetch("/api/generate-cake", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: finalPrompt,
        }),
      });

      if (!res.ok) {
        const errText = await res.text();
        console.error("API ERROR:", errText);
        throw new Error(errText || "AI failed to generate image");
      }

      const contentType = res.headers.get("content-type");

      if (!contentType?.includes("image")) {
        const errorText = await res.text();
        console.error("NOT IMAGE RESPONSE:", errorText);
        throw new Error("Invalid AI response");
      }

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);

      setImage(url);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to generate image");
    } finally {
      setLoading(false);
    }
  };

  // 📥 Download image
  const downloadImage = () => {
    if (!image) return;

    const a = document.createElement("a");
    a.href = image;
    a.download = "tjips-cake-design.png";
    a.click();
  };

  // 🧁 Order via WhatsApp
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

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    window.open(url, "_blank");
  };

  return (
    <div className="min-h-screen bg-[#fffaf5]">

      

      {/* HERO */}
      <div className="text-center py-10 px-6">
        <h2 className="text-4xl font-extrabold text-gray-800">
          AI Cake Generator 🎂
        </h2>

        <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
          Describe your dream cake and generate a luxury South African bakery design instantly.
        </p>
      </div>

      {/* MAIN GRID */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 px-6 pb-10">

        {/* INPUT */}
        <div className="bg-white p-6 rounded-2xl shadow border">

          <h2 className="font-semibold text-lg mb-3">
            Create Your Cake Idea
          </h2>

          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g. luxury wedding cake with gold roses and African elegance"
            className="w-full border rounded-xl p-4 h-40 focus:outline-none focus:ring-2 focus:ring-pink-300"
          />

          <button
            onClick={generate}
            className="mt-4 w-full bg-pink-500 hover:bg-pink-600 text-white py-3 rounded-xl font-semibold transition"
          >
            {loading ? "Generating your cake..." : "Generate Cake Design"}
          </button>

          {error && (
            <p className="text-red-500 text-sm mt-3">{error}</p>
          )}

          <p className="text-xs text-gray-400 mt-3">
            Powered by Stable Diffusion XL (Open Source AI)
          </p>

        </div>

        {/* PREVIEW */}
        <div className="bg-white p-6 rounded-2xl shadow border flex flex-col">

          <h2 className="font-semibold text-lg mb-3">
            Preview
          </h2>

          <div className="flex-1 flex items-center justify-center bg-[#fffaf5] rounded-xl border min-h-[350px]">

            {loading && (
              <div className="text-center animate-pulse text-pink-500 font-medium">
                Baking your AI cake... 🎂
              </div>
            )}

            {!loading && !image && (
              <p className="text-gray-400 text-center">
                Your generated cake will appear here
              </p>
            )}

            {image && (
              <img
                src={image}
                className="rounded-xl shadow-lg max-h-[400px] object-contain"
                alt="Generated cake"
              />
            )}

          </div>

          {/* ACTION BUTTONS */}
          {image && (
            <div className="mt-4 grid grid-cols-3 gap-3">

              <button
                onClick={downloadImage}
                className="bg-black text-white py-2 rounded-xl"
              >
                Download
              </button>

              <button
                onClick={generate}
                className="bg-pink-500 text-white py-2 rounded-xl"
              >
                Regenerate
              </button>

              <button
                onClick={orderThisDesign}
                className="bg-green-600 hover:bg-green-700 text-white py-2 rounded-xl font-semibold"
              >
                🧁 Order
              </button>

            </div>
          )}

        </div>
      </div>

      {/* FOOTER */}
      <div className="text-center text-xs text-gray-400 pb-8">
        © 2026 Tjips & Tjoklits • AI Bakery Experience 🇿🇦
      </div>

    </div>
  );
}