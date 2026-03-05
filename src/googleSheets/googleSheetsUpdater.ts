import Logger from "#common/logger.js";
import GoogleSheets from "#googleSheets/googleSheets.js";
import SpreedsheetsQueries from "#postgres/queries/spreedsheetsQueries.js";
import WarehousesQueries from "#postgres/queries/warehousesQueries.js";
import IntervalAction from "#types/intervalAction.js";
import { Knex } from "knex";

/**
 * Регулярное обновление spreedsheets по заданному интерввалу
 */
class GoogleSheetsUpdater extends IntervalAction {
    private db: Knex;
    private googleSheets: GoogleSheets;

    constructor(timeout: number, db: Knex, googleSheets: GoogleSheets) {
        super(timeout);
        this.db = db;
        this.googleSheets = googleSheets;
    }

    /**
     * Обновление данных о тарифах в spreedsheets по id из базы
     */
    protected async action() {
        try {
            Logger.info("Обновление данных в Google Sheets...");

            // Достаем данные по spreedsheets
            const spreedsheetIds = await SpreedsheetsQueries.getIds(this.db);

            if (!spreedsheetIds.length) {
                Logger.info("Таблица spreedsheets пуста!");
                return;
            }

            // Достаем данные по тарифам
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