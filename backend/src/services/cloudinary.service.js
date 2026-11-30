
import cloudinary from "../config/cloudinary.js"

export const uploadFile = (fileBuffer) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: "smartdoc/documents",
        resource_type: "auto",
        type: "authenticated",
        overwrite: false,
      },
      (error, result) => {
        if (error) {
          return reject(error);
        }

        resolve(result);
      }
    );

    uploadStream.end(fileBuffer);
  });
};

export const deleteFile = async (publicId, resourceType) => {
  return cloudinary.uploader.destroy(publicId, {
    resource_type: resourceType,
    type: "authenticated",
    invalidate: true,
  });
};

export const generateFileUrl = (file, download = false) => {

    const expiresAt = Math.floor(Date.now() / 1000) + 300

    return cloudinary.utils.private_download_url(
        file.publicId,
        file.format,
        {
            resource_type: file.resourceType,
            type: "authenticated",
            expires_at: expiresAt,
            attachment: download
        }
    )
}
