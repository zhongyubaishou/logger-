import { LogLevel, LogMessage } from './types';
import { Outputter } from './outputs/Outputter';
import { ConsoleOutputter } from './outputs/ConsoleOutputter';

export class Logger {
  private outputters: Outputter[];
  private minLevel: LogLevel;

  constructor(outputters: Outputter[] = [new ConsoleOutputter()], minLevel: LogLevel = LogLevel.VERBOSE) {
    this.outputters = outputters;
    this.minLevel = minLevel;
  }

  private shouldLog(level: LogLevel): boolean {
    const levelOrder = [LogLevel.VERBOSE, LogLevel.INFO, LogLevel.WARNING, LogLevel.ERROR];
    return levelOrder.indexOf(level) >= levelOrder.indexOf(this.minLevel);
  }

  private log(level: LogLevel, message: string | any): void {
    if (!this.shouldLog(level)) {
      return;
    }

    const logMessage: LogMessage = {
      level,
      message: typeof message === 'string' ? message : JSON.stringify(message),
      timestamp: new Date()
    };

    this.outputters.forEach(outputter => {
      outputter.output(logMessage);
    });
  }

  verbose(message: string | any): void {
    this.log(LogLevel.VERBOSE, message);
  }

  info(message: string | any): void {
    this.log(LogLevel.INFO, message);
  }

  warning(message: string | any): void {
    this.log(LogLevel.WARNING, message);
  }

  error(message: string | any): void {
    this.log(LogLevel.ERROR, message);
  }

  addOutputter(outputter: Outputter): void {
    this.outputters.push(outputter);
  }

  setMinLevel(level: LogLevel): void {
    this.minLevel = level;
  }
}