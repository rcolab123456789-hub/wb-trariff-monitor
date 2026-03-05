import { Knex } from "knex";

const spreedsheets = "spreedsheets";

/** Запросы по spreedsheets */
class SpreedsheetsQueries {
    public static async insert(knex: Knex, id: string) {
        return await knex(spreedsheets).insert({ id });
    }

    public static async getIds(knex: Knex) {
        return await knex(spreedsheets).select("id");
    }

    public static async del(knex: Knex, id: string) {
        return await knex(spreedsheets).del().where("id", id);
    }
}

export default SpreedsheetsQueries;