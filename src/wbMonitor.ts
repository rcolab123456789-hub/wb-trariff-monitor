import { getCurrentDate } from "#common/date.js";
import Logger from "#common/logger.js";
import GoogleSheets from "#googleSheets/googleSheets.js";
import WarehousesQueries from "#postgres/queries/warehousesQueries.js";
import WbClient from "#wbClient/wbClient.js";
import { Knex } from "knex";

class WbMonitor {
    private timeoutRequestData: number;
    private timeoutUpdateSheets: number;

    private db: Knex;
    private wbClient: WbClient;
    private googleSheets: GoogleSheets;

    constructor(timeoutRequestData: number, timeoutUpdateSheets: number, db: Knex, wbClient: WbClient, googleSheets: GoogleSheets) {
        this.timeoutRequestData = timeoutRequestData;
        this.timeoutUpdateSheets = timeoutUpdateSheets;

        this.db = db;
        this.wbClient = wbClient;
        this.googleSheets = googleSheets;

        this.requestData = this.requestData.bind(this);
        this.updateSheets = this.updateSheets.bind(this);
    }

    private async requestData() {
        try {
            Logger.info("Запрос данных...");

            const dateRequest = getCurrentDate();
            const result = await this.wbClient.tariffsBox(dateRequest);

            Logger.info("Сохранение данных...");

            await WarehousesQueries.insert(this.db, result.response.data.warehouseList, dateRequest);

            Logger.info("Данные сохранены упсешно!");
        }
        catch (e: any) {
            Logger.error(e.message);
        }
    }

    private async updateSheets() {
        try {
            Logger.info("Обновление данных в Google Sheets...");

            const data = await WarehousesQueries.getByDate(this.db);

            this.googleSheets.updateList(
                data.map(row => Object.keys(row).map(key => row[key]))
            );

            Logger.info("Данные Google Sheets обновлены успешно!");
        }
        catch (e: any) {
            Logger.error(e.message);
        }
    }

    public run() {
        Logger.info("Запуск WbMonitor");
        
        setInterval(this.requestData, this.timeoutRequestData);
        setInterval(this.updateSheets, this.timeoutUpdateSheets);
    }
}

export default WbMonitor;