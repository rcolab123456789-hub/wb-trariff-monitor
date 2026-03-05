import { getCurrentDate } from "#common/date.js";
import Logger from "#common/logger.js";
import WarehousesQueries from "#postgres/queries/warehousesQueries.js";
import IntervalAction from "#types/intervalAction.js";
import WbClient from "#wbClient/wbClient.js";
import { Knex } from "knex";

/** Регулярные запросы на WB (с заданным интервалом) */
class WbMonitor extends IntervalAction {
    private db: Knex;
    private wbClient: WbClient;

    constructor(timeout: number,  db: Knex, wbClient: WbClient) {
        super(timeout);
        this.db = db;
        this.wbClient = wbClient;
    }

    /** Запрос данных по тарифам и сохранение их в базе */
    protected async action() {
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
}

export default WbMonitor;