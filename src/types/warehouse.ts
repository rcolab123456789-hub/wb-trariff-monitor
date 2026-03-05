/** Данные о тарифах */
type Warehouse = {
    id: number,
    boxDeliveryBase: number,
    boxDeliveryCoefExpr: number,
    boxDeliveryLiter: number,
    boxDeliveryMarketplaceBase: number,
    boxDeliveryMarketplaceCoefExpr: number,
    boxDeliveryMarketplaceLiter: number,
    boxStorageBase: number,
    boxStorageCoefExpr: number,
    boxStorageLiter: number,
    geoName: string,
    warehouseName: string,
    date: string
}

export default Warehouse;