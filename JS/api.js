const API_BASE = "https://bible-api.com";

export async function fetchVerse (textVerse){
    try{
       const response = await fetch(`${API_BASE}${encodeURIComponent(textVerse)}`);
       if (!response.ok)
            throw new Error("Verse not found, kindly check your input");
        const data = await response.json();
        throw new Error("Verse not found, kindly check your input");
    } catch (error) {
        console.error(error);
        throw error;
    }
}

// export default fetchVerse
// module.export = fetchVerse