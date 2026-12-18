const BASE_URL = "https://striveschool-api.herokuapp.com/api/deezer";

export const cercaBrani = async (ricerca) => {
    const response = await fetch(
        `${BASE_URL}/search?q=${encodeURIComponent(ricerca)}`
    );

    if (!response.ok) {
        throw new Error("Impossibile recuperare i brani");
    }

    const data = await response.json();

    return data.data;
};