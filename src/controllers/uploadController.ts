import { Request, Response } from "express";
import { uploadStream } from "../utils/cloudinary";

export const uploadImage = async (req: Request, res: Response) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file provided" });

    const result = await uploadStream(req.file.buffer, "images", "image");
    res.json({
      success: true,
      url: result.secure_url,
      public_id: result.public_id,
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};

export const uploadMultipleImages = async (req: Request, res: Response) => {
  try {
    if (!req.files || !(req.files instanceof Array))
      return res.status(400).json({ error: "No files provided" });

    const uploads = await Promise.all(
      req.files.map((f: Express.Multer.File) =>
        uploadStream(f.buffer, "images", "image")
      )
    );

    res.json({
      success: true,
      assets: uploads.map((u) => ({
        url: u.secure_url,
        public_id: u.public_id,
      })),
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};

export const uploadVideo = async (req: Request, res: Response) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file provided" });

    const result = await uploadStream(req.file.buffer, "videos", "video");
    res.json({
      success: true,
      url: result.secure_url,
      public_id: result.public_id,
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};

export const uploadRaw = async (req: Request, res: Response) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file provided" });

    const result = await uploadStream(req.file.buffer, "files", "raw");
    res.json({
      success: true,
      url: result.secure_url,
      public_id: result.public_id,
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};
