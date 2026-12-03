import { LogLevel } from './types/enum';
import { LogEntry, LoggerConfig } from './types/types';
export declare class HIDLogger {
    private static instance;
    private logs;
    private maxLogs;
    private logToConsole;
    private logToStorage;
    private storageKey;
    private colorEnabled;
    private constructor();
    static getInstance(config?: LoggerConfig): HIDLogger;
    configure(config?: LoggerConfig): void;
    private loadLogsFromStorage;
    private saveLogsToStorage;
    private colorize;
    private getLogStyles;
    private formatLogEntry;
    private log;
    debug(message: string, data?: any): void;
    info(message: string, data?: any): void;
    warn(message: string, data?: any): void;
    error(message: string, data?: any): void;
    getLogs(): LogEntry[];
    clearLogs(): void;
    exportLogs(): string;
    downloadLogs(filename?: string): void;
    highlightLogs(filter?: {
        level?: LogLevel;
        message?: string;
    }): void;
    logPacket(direction: 'send' | 'receive', data: Uint8Array | DataView, options?: {
        reportId?: number;
        comment?: string;
        sequence?: number;
    }): void;
}
