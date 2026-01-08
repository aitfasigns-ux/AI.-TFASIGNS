
export const uploadToCloudinary = async (file: File, cloudName: string, uploadPreset: string): Promise<string> => {
  // Requirement: Use provided credentials securely. 
  // Note: cloudName and uploadPreset can be overridden via CMS, but default to user-specified 'dgi2ijauh'.
  const finalCloudName = cloudName || 'dgi2ijauh';
  const finalUploadPreset = uploadPreset || 'TFA SIgns.'; 

  if (!finalCloudName || !finalUploadPreset) {
    throw new Error("Cloudinary configuration missing.");
  }

  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', finalUploadPreset);
  // Requirement: Store images in a structured folder format in Cloudinary
  formData.append('folder', 'ai-studio/uploads/');

  try {
    const response = await fetch(`https://api.cloudinary.com/v1_1/${finalCloudName}/image/upload`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error?.message || "Cloudinary upload failed. Check credentials and folder permissions.");
    }

    const data = await response.json();
    // Return the secure URL for system use. The public_id is also part of 'data' if needed.
    return data.secure_url;
  } catch (error: any) {
    console.error("Cloudinary Service Error:", error);
    throw new Error(`Upload failed: ${error.message}`);
  }
};
