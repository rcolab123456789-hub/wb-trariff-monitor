import { TypeLog } from "#types/enums.js";
import { getCurrentDateTime } from "./date.js";

class Logger {
    private static textType: { [key: string]: string } = {
        [TypeLog.error]: "Error",
        [TypeLog.info]: "Info"
    };

    public static log(type: TypeLog, message: string) {
        console.log(`[${this.textType[type]} ${getCurrentDateTime()}] ${message}`);
    }

    public static error(message: string) { return this.log(TypeLog.error, message) }

    public static info(message: string) { return this.log(TypeLog.info, message) }
}

export default Logger;