import Env from "#common/env.js";
import WbClient from "#wbClient/wbClient.js";
import dotenv from "dotenv";
import WbMonitor from "#wbMonitor.js";
import knex, { migrate, seed } from "#postgres/knex.js";

await migrate.latest();

const client = new WbClient(Env.get('WB_KEY'));
const wbMonitor = new WbMonitor(+Env.get('WB_MONITOR_TIMEOUT'), knex, client);

wbMonitor.run();