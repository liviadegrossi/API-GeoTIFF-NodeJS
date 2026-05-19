import { writeFile } from 'node:fs/promises';
import path from 'path';
import { Buffer } from 'node:buffer';
import { fileURLToPath } from 'url';
import { INPUT_FILE_PREFIX } from './constants';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function writeGeotiffFile(geotiffBuffer){

    // validate whether the geotiffBuffer variable is a Buffer indeed
    if(!Buffer.isBuffer(geotiffBuffer)) {
        throw new TypeError('Invalid input');
    }

    const fileName = `${INPUT_FILE_PREFIX}${Date.now()}.tif`;
    const filePath = path.join(__dirname, 'geotiff', fileName);

    try {
        // writeFile resolves with undefined on success; thus, there is no status value
        await writeFile(filePath, geotiffBuffer);
        // returns the file's name in case writing it was successful
        return fileName; 

    } catch(error) {
        throw new Error(`Fail to write the geoTIFF file: ${error.message}`);
    }
}