import GoogleSheets from "#googleSheets/googleSheets.js";
import path from 'path';
import Logger from "#common/logger.js";
import WarehousesQueries from "#postgres/queries/warehousesQueries.js";
import knex from "#postgres/knex.js";

// Отображает данные по дате в spreedsheet с указанным id 
const [spreadsheetId, date] = process.argv.slice(2);
const GOOGLE_SHEETS_CREDENTIALS_PATH = path.join(process.cwd(), 'emailcredentials.json');

const googleSheets = new GoogleSheets(
    GOOGLE_SHEETS_CREDENTIALS_PATH, 
    [], 
    'stocks_coefs'
);

try {
    const data = await WarehousesQueries.getByDate(knex, date);
    await googleSheets.update(spreadsheetId, data.map(row => Object.keys(row).map(key => row[key])));
    Logger.info(`Данные по дате '${date}' отображены`);
}
catch (e: any) {
    Logger.error(e.message);
}

process.exit();