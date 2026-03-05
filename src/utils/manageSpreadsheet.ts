import Logger from "#common/logger.js";
import knex from "#postgres/knex.js";
import SpreedsheetsQueries from "#postgres/queries/spreedsheetsQueries.js";

// Добавляет/удаляет id spreedsheet или выдает список spreedsheets
const [operation, spreadsheetId] = process.argv.slice(2);

try {
    switch (operation) {
        case "add":    
            await SpreedsheetsQueries.insert(knex, spreadsheetId);   
            Logger.info(`Новый spreedsheet с id: ${spreadsheetId}`);
            break;
        case "del":
            const delResult = await SpreedsheetsQueries.del(knex, spreadsheetId); 

            (delResult) ? 
                Logger.info(`Удален spreedsheet с id: ${spreadsheetId}`) : 
                Logger.error("Spreedsheet не удален!") ;

            break;
        case "get":
            const ids = (await SpreedsheetsQueries.getIds(knex)).map(({ id }) => id);
            Logger.info(`Список spreedsheets: \n${ids.join('\n')}`);
    }
}
catch (e: any) {
    Logger.error(e.message);
}

process.exit();