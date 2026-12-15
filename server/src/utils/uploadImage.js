import { imageKit } from "../config/imageKit.js";

export const uploadImageToImageKit = async (file, folderName) => {
  try {
    if (!file || !file.buffer) {
      throw new Error("No file or buffer provided for upload.");
    }

    const uploadResponse = await new Promise((resolve, reject) => {
      imageKit.upload(
        {
          file: file.buffer,
          fileName: `${Date.now()}-${file.originalname}`,
          folder: folderName,
        },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        },
      );
    });

    return uploadResponse.url;
  } catch (error) {
    const uploadError = new Error(`Image upload failed: ${error.message}`);

    uploadError.statusCode = error.statusCode || 500;

    throw uploadError;
  }
};
