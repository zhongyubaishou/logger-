"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Logger = void 0;
const types_1 = require("./types");
const ConsoleOutputter_1 = require("./outputs/ConsoleOutputter");
class Logger {
    constructor(outputters = [new ConsoleOutputter_1.ConsoleOutputter()], minLevel = types_1.LogLevel.VERBOSE) {
        this.outputters = outputters;
        this.minLevel = minLevel;
    }
    shouldLog(level) {
        const levelOrder = [types_1.LogLevel.VERBOSE, types_1.LogLevel.INFO, types_1.LogLevel.WARNING, types_1.LogLevel.ERROR];
        return levelOrder.indexOf(level) >= levelOrder.indexOf(this.minLevel);
    }
    log(level, message) {
        if (!this.shouldLog(level)) {
            return;
        }
        const logMessage = {
            level,
            message: typeof message === 'string' ? message : JSON.stringify(message),
            timestamp: new Date()
        };
        this.outputters.forEach(outputter => {
            outputter.output(logMessage);
        });
    }
    verbose(message) {
        this.log(types_1.LogLevel.VERBOSE, message);
    }
    info(message) {
        this.log(types_1.LogLevel.INFO, message);
    }
    warning(message) {
        this.log(types_1.LogLevel.WARNING, message);
    }
    error(message) {
        this.log(types_1.LogLevel.ERROR, message);
    }
    addOutputter(outputter) {
        this.outputters.push(outputter);
    }
    setMinLevel(level) {
        this.minLevel = level;
    }
}
exports.Logger = Logger;
