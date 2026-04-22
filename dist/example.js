"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const logger_1 = require("./logger");
// Create default Logger (console output only)
const defaultLogger = new logger_1.Logger();
console.log('=== Default Logger Test ===');
defaultLogger.verbose('This is a verbose level log');
defaultLogger.info('This is an info level log');
defaultLogger.warning('This is a warning level log');
defaultLogger.error('This is an error level log');
// Create Logger with file output
const fileLogger = new logger_1.Logger([], logger_1.LogLevel.INFO);
fileLogger.addOutputter(new logger_1.FileOutputter('app.log'));
console.log('\n=== File Output Logger Test ===');
fileLogger.verbose('This log won\'t output because level is lower than INFO');
fileLogger.info('This is an info level log, will output to file');
fileLogger.error('This is an error level log, will output to file');
// Test object serialization
const testObject = { name: 'Test', value: 123, nested: { key: 'value' } };
console.log('\n=== Object Serialization Test ===');
defaultLogger.info(testObject);
