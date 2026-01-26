
const API_URL = process.env.NEXT_API_URL;

export const uploadImage = async (image: FormData) => {
    const res = await fetch(`${API_URL}/files/upload`, {
        method: "POST",
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'multipart/form-data',
        },
        body: image,
    });
    return await res.json();
}