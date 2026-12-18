export const loadState = () => {
    try {
        const savedState = localStorage.getItem("spotifyState");

        if (savedState === null) {
            return undefined;
        }

        return JSON.parse(savedState);

    } catch (error) {
        console.error("Errore nel recupero dello stato", error);
        return undefined;
    }
};

export const saveState = (state) => {
    try {
        localStorage.setItem("spotifyState", JSON.stringify(state));

    } catch (error) {
        console.error("Errore nel salvataggio dello stato", error);
    }
};