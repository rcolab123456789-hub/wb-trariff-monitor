import { google, sheets_v4 } from 'googleapis';;
import {GoogleAuth} from 'google-auth-library';
import fs from 'fs';
import Logger from '#common/logger.js';

class GoogleSheets {
    private spreadsheetIds: string[];
    private auth: GoogleAuth;
    private service: sheets_v4.Sheets;
    private listName: string;

    constructor(credintalsPath: string, spreadsheetIds: string[], listName: string) {
        this.auth = new GoogleAuth({
            scopes: 'https://www.googleapis.com/auth/spreadsheets',
            credentials: JSON.parse(fs.readFileSync(credintalsPath).toString())
        });

        this.service = google.sheets({version: 'v4', auth: this.auth});
        this.spreadsheetIds = spreadsheetIds;
        this.listName = listName;
    }

    public updateList(data: string[][]) {
        let countRows = Math.ceil(data.length / this.spreadsheetIds.length);

        this.spreadsheetIds.forEach((spreadsheetId, i) => {
            this.update(spreadsheetId, data.slice(i * countRows, (i + 1) * countRows));
        });
    }

    public async update(spreadsheetId: string, data: string[][]) {
        await this.service.spreadsheets.values.clear({ 
            spreadsheetId,
            range: `${this.listName}!A2:Z`
        });

        const leftCell = String.fromCharCode(data[0].length + 64);

        // Create the new spreadsheet.
        let result = await this.service.spreadsheets.values.update({
            spreadsheetId,
            range: `${this.listName}!A2:${leftCell}${data.length + 1}`,
            valueInputOption: "RAW",
            requestBody: {
                values: data
            }
        });

        Logger.info(`Данные Google Sheets '${spreadsheetId}' обновлены результат: ${result.statusText}`);
    }
}

export default GoogleSheets;