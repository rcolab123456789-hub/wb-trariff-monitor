import WbClient from "#wbClient/wbClient.js";
import WbMonitor from "#wbClient/wbMonitor.js";
import knex, { migrate, seed } from "#postgres/knex.js";
import GoogleSheets from "#googleSheets/googleSheets.js";
import path from 'path';
import GoogleSheetsUpdater from "#googleSheets/googleSheetsUpdater.js";
import IntervalAction from "#types/intervalAction.js";
import env from "#config/env/env.js";
import SpreedsheetsQueries from "#postgres/queries/spreedsheetsQueries.js";

await migrate.latest();
await seed.run();

const client = new WbClient(env.WB_KEY);

const GOOGLE_SHEETS_CREDENTIALS_PATH = path.join(process.cwd(), 'emailcredentials.json');
const spreedsheetIds = (await SpreedsheetsQueries.getIds(knex)).map(({ id }) => id);

if (!spreedsheetIds.length) {
    throw Error("Таблица spreedsheets пуста!");
}

const googleSheets = new GoogleSheets(
    GOOGLE_SHEETS_CREDENTIALS_PATH, 
    spreedsheetIds, 
    'stocks_coefs'
);

// Задаются действия, которые будут повторятся через заднные интервалы
const actions: IntervalAction[] = [ 
    new GoogleSheetsUpdater(
        env.WB_MONITOR_TIMEOUT_UPDATE_GOOGLE_SHEETS, 
        knex,
        googleSheets
    ), 
    new WbMonitor(
        env.WB_MONITOR_TIMEOUT_REQUEST_DATA, 
        knex,
        client
    )
];

// Запуск
actions.forEach(action => action.run());