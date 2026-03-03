import Env from "#common/env.js";
import WbClient from "#wbClient/wbClient.js";
import WbMonitor from "#wbMonitor.js";
import knex, { migrate } from "#postgres/knex.js";
import GoogleSheets from "#googleSheets/googleSheets.js";
import path from 'path';
import fs from 'fs';

await migrate.latest();

const client = new WbClient(Env.get('WB_KEY'));

const googleSheets = new GoogleSheets(
    path.join(process.cwd(), Env.get('GOOGLE_SHEETS_CREDENTIALS_FILE')), 
    fs.readFileSync("spreadsheetIds").toString().split('\r\n'), 
    'stocks_coefs'
);

const wbMonitor = new WbMonitor(
    +Env.get('WB_MONITOR_TIMEOUT_REQUEST_DATA'), 
    +Env.get('WB_MONITOR_TIMEOUT_UPDATE_GOOGLE_SHEETS'), 
    knex,
    client, 
    googleSheets
);

wbMonitor.run();