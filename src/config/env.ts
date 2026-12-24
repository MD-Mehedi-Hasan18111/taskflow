import "dotenv/config";

const Database_url = process.env.DB_URL;
if(!Database_url){
	throw new Error("Database url is missing in .env");
}

export const env = {
	PORT: Number(process.env.PORT ?? 9000),
	DB_URL: Database_url,
};
