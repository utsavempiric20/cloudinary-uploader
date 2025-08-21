import express from "express";
import upload from "../middleware/upload";
import {
  uploadImage,
  uploadMultipleImages,
  uploadVideo,
  uploadRaw,
} from "../controllers/uploadController";

const router = express.Router();

router.post("/image", upload.single("file"), uploadImage);
router.post("/images", upload.array("files", 10), uploadMultipleImages);
router.post("/video", upload.single("file"), uploadVideo);
router.post("/raw", upload.single("file"), uploadRaw);

export default router;
