import { TypeLog } from "#types/enums.js";
import { getCurrentDateTime } from "./date.js";

class Logger {
    private static textType: { [key: string]: string } = {
        [TypeLog.error]: "Error",
        [TypeLog.info]: "Info"
    };

    public static Log(type: TypeLog, message: string) {
        console.log(`[${this.textType[type]} ${getCurrentDateTime()}] ${message}`);
    }

    public static Error(message: string) { return this.Log(TypeLog.error, message) }

    public static Info(message: string) { return this.Log(TypeLog.info, message) }
}

export default Logger;