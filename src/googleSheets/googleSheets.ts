import { google, sheets_v4 } from 'googleapis';;
import {GoogleAuth} from 'google-auth-library';
import fs from 'fs';
import Logger from '#common/logger.js';

/** Работа c Google Sheets */
class GoogleSheets {
    private auth: GoogleAuth;
    private service: sheets_v4.Sheets;
    private listName: string;

    /** credintalsPath - данные для аутентификации */
    constructor(credintalsPath: string, listName: string) {
        this.auth = new GoogleAuth({
            scopes: 'https://www.googleapis.com/auth/spreadsheets',
            credentials: JSON.parse(fs.readFileSync(credintalsPath).toString())
        });

        this.service = google.sheets({version: 'v4', auth: this.auth});
        this.listName = listName;
    }

    /** Обновление списка spreadsheet */
    public updateList(spreadsheetIds: string[], data: string[][]) {
        spreadsheetIds.forEach((spreadsheetId) => {
            this.update(spreadsheetId, data);
        });
    }

    /** Обновление данных spreadsheet по его id */
    public async update(spreadsheetId: string, data: string[][]) {
        if (!data.length) return;

        // Отчищает spreadsheet
        await this.service.spreadsheets.values.clear({ 
            spreadsheetId,
            range: `${this.listName}!A2:Z`
        });

        const leftCell = String.fromCharCode(data[0].length + 64);

        // Задаются новые данные
        let result = await this.service.spreadsheets.values.update({
            spreadsheetId,
            range: `${this.listName}!A2:${leftCell}${data.length + 1}`,
            valueInputOption: "RAW",
            requestBody: {
                values: data
            }
        });

        Logger.info(`Данные Google Sheets обновлены (id: '${spreadsheetId}', результат: ${result.statusText})`);
    }
}

export default GoogleSheets;