import { LogMessage } from '../types';

export interface Outputter {
  output(message: LogMessage): void;
}