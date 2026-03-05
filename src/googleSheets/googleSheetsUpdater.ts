import Logger from "#common/logger.js";
import GoogleSheets from "#googleSheets/googleSheets.js";
import SpreedsheetsQueries from "#postgres/queries/spreedsheetsQueries.js";
import WarehousesQueries from "#postgres/queries/warehousesQueries.js";
import IntervalAction from "#types/intervalAction.js";
import { Knex } from "knex";

class GoogleSheetsUpdater extends IntervalAction {
    private db: Knex;
    private googleSheets: GoogleSheets;

    constructor(timeout: number, db: Knex, googleSheets: GoogleSheets) {
        super(timeout);
        this.db = db;
        this.googleSheets = googleSheets;
    }

    protected async action() {
        try {
            Logger.info("Обновление данных в Google Sheets...");

            const spreedsheetIds = await SpreedsheetsQueries.getIds(this.db);

            if (!spreedsheetIds.length) {
                Logger.info("Таблица spreedsheets пуста!");
                return;
            }

            const data = await WarehousesQueries.getByDate(this.db);

            this.googleSheets.updateList(
                spreedsheetIds.map(({ id }) => id),
                data.map(row => Object.keys(row).map(key => row[key]))
            );

            Logger.info("Данные Google Sheets обновлены успешно!");
        }
        catch (e: any) {
            Logger.error(e.message);
        }
    }
}

export default GoogleSheetsUpdater;