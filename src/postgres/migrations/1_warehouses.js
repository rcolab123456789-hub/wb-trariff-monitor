const warehouses = "warehouses";

/**
 * @param {import("knex").Knex} knex
 * @returns {Promise<void>}
 */
export async function up(knex) {
    return knex.schema.createTable(warehouses, function (table) {
        table.increments("id").primary();
        table.text("boxDeliveryBase");
        table.text("boxDeliveryCoefExpr");
        table.text("boxDeliveryLiter");
        table.text("boxDeliveryMarketplaceBase");
        table.text("boxDeliveryMarketplaceCoefExpr");
        table.text("boxDeliveryMarketplaceLiter");
        table.text("boxStorageBase");
        table.text("boxStorageCoefExpr");
        table.text("boxStorageLiter");
        table.text("warehouseName");
        table.text("geoName");
        table.text("date");
    });
}

/**
 * @param {import("knex").Knex} knex
 * @returns {Promise<void>}
 */
export async function down(knex) {
    return knex.schema.dropTable(warehouses);
}
