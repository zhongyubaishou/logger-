import { LogMessage, LogLevel } from '../types';
import { Outputter } from './Outputter';

export class ConsoleOutputter implements Outputter {
  output(message: LogMessage): void {
    const { level, message: logMessage, timestamp } = message;
    const formattedTimestamp = timestamp.toISOString();
    const formattedMessage = `[${formattedTimestamp}] [${level.toUpperCase()}] ${logMessage}`;

    switch (level) {
      case LogLevel.VERBOSE:
        console.log(formattedMessage);
        break;
      case LogLevel.INFO:
        console.info(formattedMessage);
        break;
      case LogLevel.WARNING:
        console.warn(formattedMessage);
        break;
      case LogLevel.ERROR:
        console.error(formattedMessage);
        break;
      default:
        console.log(formattedMessage);
    }
  }
}