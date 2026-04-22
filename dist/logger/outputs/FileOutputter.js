"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FileOutputter = void 0;
function NativeFileWriteSync(filePath, buffer) {
    console.log(`[File IO ${filePath}] ${buffer}`);
}
class FileOutputter {
    constructor(filePath) {
        this.filePath = filePath;
    }
    output(message) {
        const { level, message: logMessage, timestamp } = message;
        const formattedTimestamp = timestamp.toISOString();
        const formattedMessage = `[${formattedTimestamp}] [${level.toUpperCase()}] ${logMessage}\n`;
        NativeFileWriteSync(this.filePath, formattedMessage);
    }
}
exports.FileOutputter = FileOutputter;
