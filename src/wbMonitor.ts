import { getCurrentDate } from "#common/date.js";
import Logger from "#common/logger.js";
import WarehousesQueries from "#postgres/queries/warehousesQueries.js";
import WbClient from "#wbClient/wbClient.js";
import { Knex } from "knex";

class WbMonitor {
    private timeout: number;
    private db: Knex;
    private wbClient: WbClient;

    constructor(timeout: number, db: Knex, wbClient: WbClient) {
        this.timeout = timeout;
        this.db = db;
        this.wbClient = wbClient;
        this.action = this.action.bind(this);
    }

    private async action() {
        try {
            Logger.Info("Запрос данных...");

            const dateRequest = getCurrentDate();
            const result = await this.wbClient.tariffsBox(dateRequest);
            
            Logger.Info("Сохранение...");

            await WarehousesQueries.insert(this.db, result.response.data.warehouseList, dateRequest);

            Logger.Info("Успешно!");
        }
        catch (e: any) {
            Logger.Error(e.message);
        }
    }

    public run() {
        Logger.Info("Запуск WbMonitor");
        setTimeout(this.action, this.timeout);
    }
}

export default WbMonitor;