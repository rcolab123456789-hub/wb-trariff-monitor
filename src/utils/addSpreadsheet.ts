import Logger from "#common/logger.js";
import knex from "#postgres/knex.js";
import SpreedsheetsQueries from "#postgres/queries/spreedsheetsQueries.js";

// Добавляет новый id spreedsheet
const [spreadsheetId] = process.argv.slice(2);

try {
    await SpreedsheetsQueries.insert(knex, spreadsheetId);
    Logger.info(`Новый spreedsheet с id: ${spreadsheetId}`);
}
catch (e: any) {
    Logger.error(e.message);
}

process.exit();