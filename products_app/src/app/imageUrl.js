import { API_BASE_URL } from "./axios";

export const getImageUrl = (imageUrl) => {

    if (!imageUrl) {
        return "";
    }

    // Already a complete URL
    if (
        imageUrl.startsWith("http://") ||
        imageUrl.startsWith("https://")
    ) {
        return imageUrl;
    }

    // Remove leading slash if present
    const path = imageUrl.startsWith("/")
        ? imageUrl.substring(1)
        : imageUrl;

    return `${API_BASE_URL}/${path}`;
};