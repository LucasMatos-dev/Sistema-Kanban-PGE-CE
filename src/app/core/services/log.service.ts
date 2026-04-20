import { Injectable } from '@angular/core';

export interface LogEntry {
  timestamp: Date;
  level: 'INFO' | 'WARN' | 'ERROR';
  message: string;
  context?: any;
}

@Injectable({
  providedIn: 'root'
})
export class LogService {
  private logs: LogEntry[] = [];

  info(message: string, context?: any) {
    this.addLog('INFO', message, context);
  }

  warn(message: string, context?: any) {
    this.addLog('WARN', message, context);
  }

  error(message: string, context?: any) {
    this.addLog('ERROR', message, context);
  }

  private addLog(level: 'INFO' | 'WARN' | 'ERROR', message: string, context?: any) {
    const entry: LogEntry = {
      timestamp: new Date(),
      level,
      message,
      context
    };
    this.logs.push(entry);
    
    // In a real application, you might send this to a backend logging service
    switch (level) {
      case 'INFO':
        console.log(`[INFO] ${message}`, context ? context : '');
        break;
      case 'WARN':
        console.warn(`[WARN] ${message}`, context ? context : '');
        break;
      case 'ERROR':
        console.error(`[ERROR] ${message}`, context ? context : '');
        break;
    }
  }

  getLogs(): LogEntry[] {
    return [...this.logs];
  }
}
