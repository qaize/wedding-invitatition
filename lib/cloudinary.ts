// lib/cloudinary.ts
// Singleton konfigurasi Cloudinary

import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key:    process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure:     true,
});

export default cloudinary;

// ──────────────────────────────────────────────
// Helper: upload buffer ke Cloudinary
// ──────────────────────────────────────────────
export async function uploadToCloudinary(
  buffer: Buffer,
  options: {
    folder?: string;
    public_id?: string;
    transformation?: object[];
  } = {}
) {
  return new Promise<{ public_id: string; secure_url: string; width: number; height: number }>(
    (resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          {
            folder:         options.folder ?? "wedding/gallery",
            public_id:      options.public_id,
            resource_type:  "image",
            transformation: options.transformation ?? [
              { quality: "auto:good" },
              { fetch_format: "auto" },
            ],
          },
          (error, result) => {
            if (error || !result) return reject(error ?? new Error("Upload gagal"));
            resolve({
              public_id:   result.public_id,
              secure_url:  result.secure_url,
              width:       result.width,
              height:      result.height,
            });
          }
        )
        .end(buffer);
    }
  );
}

// ──────────────────────────────────────────────
// Helper: hapus foto dari Cloudinary
// ──────────────────────────────────────────────
export async function deleteFromCloudinary(publicId: string) {
  return cloudinary.uploader.destroy(publicId);
}
