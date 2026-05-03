import type { Characters, Regions } from "./type";

// De async functie die belooft (Promise) een array van Characters terug te geven //
export async function getCharacters(): Promise<Characters[]>{
    try {
        const urlCharacters: string = "https://raw.githubusercontent.com/giovanniverresen-ctrl/Dataset-Project-WebOntwikkeling/refs/heads/main/Dateset-Project/json/Characters.json"
        const responseCharacters = await fetch(urlCharacters);

        if (!responseCharacters.ok){
            throw new Error(`HTTP fout opgetreden ==> Status ${responseCharacters.status}`);
        }

        // Zet de data om naar JSON en vertel TypeScript wat het type is //
        const dataCharacters: Characters[] = await responseCharacters.json();
        return dataCharacters;
    }
    catch(error:any) {
        console.error(`Er ging iets mis bij het inlezen van de data.`, error);
        return error;
        // return [] 
    }
}

export async function getRegions(): Promise<Regions[]> {
    try {
        const urlRegions: string = "https://raw.githubusercontent.com/giovanniverresen-ctrl/Dataset-Project-WebOntwikkeling/refs/heads/main/Dateset-Project/json/Regions.json"
        const responseRegions = await fetch(urlRegions);

        if (!responseRegions.ok){
            throw new Error(`HTTP fout opgetreden ==> Status ${responseRegions.status}`);
        }

        const dataRegions: Regions[] = await responseRegions.json();
        return dataRegions;
    } 
    catch (error:any) {
        console.error(`Er ging iets mis bij het inlezen van de data.`, error);
        return error;
        // return [] 
    }
}

export async function getCharacterById(id: string): Promise<Characters | undefined> {
    try {
        const characters = await getCharacters();
        const characterFoundById = characters.find(char => char.id === id)
        return characterFoundById;
    } 
    catch (error:any) {
        console.error(`Er ging iets mis bij het ophalen van ID ${id}:`, error);
        return undefined; 
    }
}

export async function getRegionById (id: string): Promise<Regions |  undefined> {
    try {
        const regions = await getRegions();
        const regionFoundById = regions.find(reg => reg.id === id);
        return regionFoundById;
    } 
    catch (error:any) {
        console.error('Er ging iets mis bij het ophalen van ID ${id}:', error);
        return undefined;
    }
}
