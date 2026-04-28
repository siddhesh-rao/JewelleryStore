import streamifier from "streamifier";
import cloudinary, { cloudinaryEnabled } from "../config/cloudinary.js";

export const uploadImageBuffer = async (fileBuffer, folder) => {
  if (!fileBuffer) {
    return "";
  }

  if (!cloudinaryEnabled) {
    return "";
  }

  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: "image",
      },
      (error, result) => {
        if (error) {
          reject(error);
          return;
        }

        resolve(result.secure_url);
      }
    );

    streamifier.createReadStream(fileBuffer).pipe(uploadStream);
  });
};

