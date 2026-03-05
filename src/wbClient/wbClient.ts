/** Запросы на WB */
class WbClient {
    private url: string = "https://common-api.wildberries.ru/api/v1";
    private key: string;

    constructor(key: string) {
        this.key = key;
    }

    public async tariffsBox(date: string) {
        const result = await fetch(
            `${this.url}/tariffs/box?date=${date}`,
            {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${this.key}`
                }
            }
        )
            .then(res => res.json());
        
        return result;
    }
}

export default WbClient;