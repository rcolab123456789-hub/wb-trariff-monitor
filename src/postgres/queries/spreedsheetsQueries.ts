import { Knex } from "knex";

const spreedsheets = "spreedsheets";

class SpreedsheetsQueries {
    public static async insert(knex: Knex, id: string) {
        await knex(spreedsheets).insert({ id });
    }

    public static async getIds(knex: Knex) {
        return (await knex(spreedsheets).select("id"));
    }
}

export default SpreedsheetsQueries;