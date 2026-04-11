import { supabase } from "./supabase";

export async function uploadImageToSupabase(blob: Blob) {
  const fileName = `cakes/${Date.now()}.png`;

  const { error } = await supabase.storage
    .from("cakes")
    .upload(fileName, blob, {
      contentType: "image/png",
      upsert: true,
    });

  if (error) {
    console.error("Upload error:", error);
    throw new Error("Upload failed");
  }

  const { data } = supabase.storage
    .from("cakes")
    .getPublicUrl(fileName);

  return data.publicUrl;
}