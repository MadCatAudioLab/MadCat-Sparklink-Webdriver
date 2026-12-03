import type { XDKeyboardV2 } from '../../index';
import { KeyboardItemInfo, System } from '../types/type';
export declare class ExportController {
    private advancedKeysSdkMap;
    success: boolean;
    private keyBoard;
    constructor(keyBoard: XDKeyboardV2);
    private encryptData;
    exportConfiguration(data: any, filename: string): Promise<void>;
    exportConfigurationData(data: any): Promise<any>;
    exportNOEncryptConfiguration(data: any, filename: string): Promise<void>;
    importNOEncryptConfiguration(file: File, keyboardLayout: KeyboardItemInfo[], system: System): Promise<any>;
    importConfiguration(file: File, keyboardLayout: KeyboardItemInfo[], system: System): Promise<any>;
    importConfigurationData(data: any, keyboardLayout: KeyboardItemInfo[], system: System): Promise<any>;
    importNOEncryptConfigurationData(data: any, keyboardLayout: KeyboardItemInfo[], system: System): Promise<any>;
    private setImportData;
    private setAllLightingAndCustom;
    private setKeyboards;
    private setPerformance;
    private setAdvancedKeys;
    private setCustomKeys;
    private setMacro;
    private setImportConfigName;
}
