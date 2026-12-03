import { XDKeyboard } from '../../index';
import type { ImportResult, KeyboardConfig } from '../utils/validate';
export declare class ExportController {
    private keyBoard;
    private advancedKeysSdkMap;
    success: boolean;
    constructor(keyBoard: XDKeyboard);
    private encryptData;
    exportEncryptedJSON(data: KeyboardConfig, filename: string): Promise<void>;
    importEncryptedJSON(file: File): Promise<ImportResult>;
    private validateKeyboardConfig;
    private setImportData;
    private setLighting;
    private setMainLighting;
    private setLogoLighting;
    private setKeyboards;
    private setPerformance;
    private setAdvancedKeys;
    private setCustomKeys;
    private setCustomLight;
    private setSystem;
    private setMacro;
    private getValues;
}
