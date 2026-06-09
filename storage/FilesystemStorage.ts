import { writeFile } from 'node:fs/promises';
import path from 'path';
import { Buffer } from 'node:buffer';
import { fileURLToPath } from 'url';
import { INPUT_FILE_PREFIX } from '../constants.js';
import { IGeotiffStorage } from './IGeotiffStorage.js';


export class FilesystemStorage implements IGeotiffStorage {

    __filename: string = fileURLToPath(import.meta.url);
    __dirname: string = path.dirname('');

    async saveFile(geotiffBuffer: Buffer): Promise<string> {

        // do I need to test it since the parameter's type is defined?
        if(!Buffer.isBuffer(geotiffBuffer)) {
            throw new TypeError('Invalid input');
        }

        const fileName: string = `${INPUT_FILE_PREFIX}${Date.now()}.tif`;
        const filePath: string = path.join(this.__dirname, 'geotiff', fileName);

        try{
            await writeFile(filePath, geotiffBuffer);
            // returns the file's name in case saving was successful
            return new Promise((resolve, reject) => {
                resolve(fileName);
                reject('Fail to save the geoTIFF file to disk');
            });
        } catch (error) {
            throw new Error(`Fail to save the geoTIFF file to disk: ${error}`);
        }
        
    }
}