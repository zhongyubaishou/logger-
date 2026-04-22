import { LogMessage } from '../types';
import { Outputter } from './Outputter';

function NativeFileWriteSync(filePath: string, buffer: string): void {
  console.log(`[File IO ${filePath}] ${buffer}`);
}

export class FileOutputter implements Outputter {
  private filePath: string;

  constructor(filePath: string) {
    this.filePath = filePath;
  }

  output(message: LogMessage): void {
    const { level, message: logMessage, timestamp } = message;
    const formattedTimestamp = timestamp.toISOString();
    const formattedMessage = `[${formattedTimestamp}] [${level.toUpperCase()}] ${logMessage}\n`;
    
    NativeFileWriteSync(this.filePath, formattedMessage);
  }
}