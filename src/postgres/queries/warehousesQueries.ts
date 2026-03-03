import { Knex } from "knex";
import Warehouse from "../../types/warehouse.js";
import { getCurrentDate } from "#common/date.js";

const warehouses = "warehouses";

class WarehousesQueries {
    public static async insert(db: Knex, list: Warehouse[], date: string) {
        if (!list.length) return;

        list.forEach(item => item.date = date);
        await db.del().from(warehouses).where("date", date);

        await db.insert(list).into(warehouses);
    }

    public static async getByDate(db: Knex, date: string = getCurrentDate()) {
        return await db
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
            .from(warehouses)
            .where("date", date);
    }
}

export default WarehousesQueries;