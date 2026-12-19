 const isNumberArray = (value: unknown): value is number[] =>
        Array.isArray(value) && value.every((item) => typeof item === "number");
    

export const loadReaden = (): number[] => {
        try {
            const stored = localStorage.getItem("exam.readen");
            const parsed: unknown = stored ? JSON.parse(stored) : [];
            return isNumberArray(parsed) ? parsed : [];
        } catch {
            return []; // JSON invalide
        }
    };

export const loadChrono = (): number[] => {
    try {
        const stored = localStorage.getItem("chronoSaved");
        const parsed: unknown = stored ? JSON.parse(stored) : [];
        return isNumberArray(parsed) ? parsed : [];
    }catch{
        return [];
    }
}