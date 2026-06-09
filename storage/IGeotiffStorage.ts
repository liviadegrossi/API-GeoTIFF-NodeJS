// Every storage method (database, filesystem, etc.) must satisfy this interface
import { Buffer } from 'node:buffer';

export interface IGeotiffStorage {
    saveFile(buffer: Buffer): Promise<string>;
}

