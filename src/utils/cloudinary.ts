import { v2 as cloudinary, UploadApiResponse } from "cloudinary";
import streamifier from "streamifier";
import dotenv from "dotenv";
dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME!,
  api_key: process.env.CLOUDINARY_API_KEY!,
  api_secret: process.env.CLOUDINARY_API_SECRET!,
});

export function uploadStream(
  fileBuffer: Buffer,
  folder = "uploads",
  resource_type: "image" | "video" | "raw" | "auto" = "auto"
): Promise<UploadApiResponse> {
  return new Promise((resolve, reject) => {
    const options = { folder, resource_type };
    const upload = cloudinary.uploader.upload_stream(options, (err, result) => {
      if (err || !result) reject(err);
      else resolve(result);
    });
    streamifier.createReadStream(fileBuffer).pipe(upload);
  });
}

export { cloudinary };
