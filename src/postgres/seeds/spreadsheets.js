/**
 * @param {import("knex").Knex} knex
 * @returns {Promise<void>}
 */
export async function seed(knex) {
    const spreedsheets = "spreedsheets";

    if ((await knex(spreedsheets).limit(1)).length) return;

    await knex(spreedsheets).insert([
        { id: "1hCIN-vLkGHPvZ8FBV0LjxTjfsHrXPGvUzepHg7GA6lA" },
        { id: "1frKrCK6I7rFO6sVbkTacw3V_H-QnXhov7OiGf35QKW0" },
        { id: "1myMdikVRFMKeewptYrMwAXzSvkPpjED7TYcDDvamEcs" },
        { id: "13wk4goxWSjipyTi8l9hZ9iSazZjB178fyM4Vx5wFKF8" },
    ]);
}