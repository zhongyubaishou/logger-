"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConsoleOutputter = void 0;
const types_1 = require("../types");
class ConsoleOutputter {
    output(message) {
        const { level, message: logMessage, timestamp } = message;
        const formattedTimestamp = timestamp.toISOString();
        const formattedMessage = `[${formattedTimestamp}] [${level.toUpperCase()}] ${logMessage}`;
        switch (level) {
            case types_1.LogLevel.VERBOSE:
                console.log(formattedMessage);
                break;
            case types_1.LogLevel.INFO:
                console.info(formattedMessage);
                break;
            case types_1.LogLevel.WARNING:
                console.warn(formattedMessage);
                break;
            case types_1.LogLevel.ERROR:
                console.error(formattedMessage);
                break;
            default:
                console.log(formattedMessage);
        }
    }
}
exports.ConsoleOutputter = ConsoleOutputter;
