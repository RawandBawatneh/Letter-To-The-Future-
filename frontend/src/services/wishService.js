
const API_URL = "http://127.0.0.1:8000/api/wishes";

export async function createWish(data) {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    if (!response.ok) {
        throw new Error("Failed to save your letter.");
    }

    return await response.json();
}

export async function getWishes() {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Failed to load wishes.");
    }

    return await response.json();
}
