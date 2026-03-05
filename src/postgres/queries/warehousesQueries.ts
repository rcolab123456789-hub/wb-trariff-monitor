import knex, { Knex } from "knex";
import Warehouse from "../../types/warehouse.js";
import { getCurrentDate } from "#common/date.js";

const warehouses = "warehouses";

/** Запросы по тарифам */
class WarehousesQueries {
    public static async insert(db: Knex, list: Warehouse[], date: string) {
        if (!list.length) return;

        list.forEach(item => item.date = date);

        await db(warehouses).del().where("date", date);
        await db(warehouses).insert(list);
    }

    /** Для сортировки по строковым данным, которые в основном содеражат числа */
    private static getOrderCoefColumn(column: string) {
        return `(case when pg_input_is_valid("${column}", 'decimal') then "${column}"::decimal else 0 end)`;
    }

    /** Данные по тарифам на указанную дату (если дата не указана, то берется текущая)*/
    public static async getByDate(db: Knex, date: string = getCurrentDate()) {
        return await db(warehouses)
            .select(
                "boxDeliveryBase",
                "boxDeliveryCoefExpr",
                "boxDeliveryLiter",
                "boxDeliveryMarketplaceBase",
                "boxDeliveryMarketplaceCoefExpr",
                "boxDeliveryMarketplaceLiter",
                "boxStorageBase",
                "boxStorageCoefExpr",
                "boxStorageLiter",
                "geoName",
                "warehouseName"
            )
            .where("date", date)
            .orderByRaw([
                this.getOrderCoefColumn('boxDeliveryCoefExpr'),
                this.getOrderCoefColumn('boxDeliveryMarketplaceCoefExpr'),
                this.getOrderCoefColumn('boxStorageCoefExpr')
            ].join(', '));
    }
}

export default WarehousesQueries;