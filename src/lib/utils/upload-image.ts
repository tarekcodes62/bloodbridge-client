'use client';

const IMGBB_API_KEY = process.env.NEXT_PUBLIC_IMGBB_API_KEY;

interface ImageBBResponse {
  success: boolean;
  data: {
    url: string;
    display_url: string;
  };
}

export const uploadImage = async (image: File): Promise<string> => {
  if (!IMGBB_API_KEY) {
    throw new Error('ImageBB API key is missing.');
  }

  if (!image.type.startsWith('image/')) {
    throw new Error('Please select a valid image.');
  }

  const formData = new FormData();

  formData.append('image', image);

  const response = await fetch(
    `https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`,
    {
      method: 'POST',
      body: formData,
    },
  );

  const result: ImageBBResponse = await response.json();

  if (!response.ok || !result.success) {
    throw new Error('Image upload failed. Please try again.');
  }

  return result.data.display_url;
};
