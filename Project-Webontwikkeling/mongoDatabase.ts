import { Characters, Regions } from "./type";
import { envConfig } from "./config";
import { Collection, MongoClient, ObjectId} from "mongodb";

const url = `${envConfig.mongoUrlFirstPart}${envConfig.mongoUser}:${envConfig.mongoPassword}${envConfig.mongoUrlLastPart}`;
const client = new MongoClient(url);

const db = client.db("Project-Webontwikkeling-Overwatch");
const charactersCollection : Collection<Characters> = db.collection("Characters");
const regionsCollection : Collection<Regions> = db.collection("Region");

async function dataCharacters(): Promise<Characters[]>{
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

export async function dataRegions(): Promise<Regions[]> {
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

export async function connect() {
    try {
        await client.connect();
        await seed();
        console.log(`Connected to MongoDb!`);
        process.on("connected", exit);
    } catch (error) {
        console.error(`MongoDb connection error`,error);
    }
}

async function exit() {
    try {
        await client.close();
        console.log(`Disconnected from MongoDb!`);
    } catch (error) {
        console.error(`MongoDb disconnection error`, error);
    }
    process.exit(0);

}

async function seed() {
    try {
        let countCharacters = await charactersCollection.countDocuments();
        let countRegions = await regionsCollection.countDocuments();

        if (countCharacters > 0 || countRegions > 0) {
            console.log(`⚠️ Opruimen gestart... Gevonden: ${countRegions} regions en ${countCharacters} characters.`);

            // verwijder alles //
            await charactersCollection.deleteMany({});
            await regionsCollection.deleteMany({});
            console.log("Old date succesfully removed!");
        }
        else {
            console.log("Database was already empty. Nothing to cleanup!");
        }

        countCharacters = await charactersCollection.countDocuments();
        countRegions = await regionsCollection.countDocuments();


        if (countCharacters === 0 || countRegions ===0) {
            console.log("Database is empty, filling with data!");

            const characters = await dataCharacters();
            const regions = await dataRegions();

            if (characters || regions) {
                await charactersCollection.insertMany(characters);
                await regionsCollection.insertMany(regions);
            }
            else {
                console.log("Datebase was not empty");
            }
        }
    } catch (error) {
        console.error("Error while seeding the database!",error);
    }
}

export async function getCharacters(): Promise<Characters[]>{
    return await charactersCollection.find().toArray();
}

export async function getRegions(): Promise<Regions[]> {
    return await regionsCollection.find().toArray();
}

export async function getCharacterById(id: string): Promise<Characters> {
    const characterById = await charactersCollection.findOne({id : id});

    if (!characterById) {
        throw new Error(`Character with id ${id} not found!`)
    }

    return characterById;
}

export async function getRegionById(id: string): Promise<Regions> {
    const regionById = await regionsCollection.findOne({id : id});

    if (!regionById) {
        throw new Error(`Region with id ${id} not found!`)
    }

    return regionById;
}

export async function updateCharacter(character: Partial<Characters>) {
    try {
        const result = await charactersCollection.updateOne({id: character.id}, {$set: {
            alias: character.alias,
            base_hp: character.base_hp,
            role: character.role,
        }
    });
        return result;
    } catch (error) {
        console.error(`fout in de database bij updating character`);
        throw error;
    }
}
    
