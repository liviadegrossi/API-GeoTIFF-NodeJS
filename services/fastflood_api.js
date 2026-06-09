import { Buffer } from 'node:buffer';
import https from 'node:https';

// Request the geoTIFF file resulting from the flood simulation
function requestGeotiffFile(geotiffFileUrl) {

    return new Promise((resolve, reject) => {
        const request = https.get(geotiffFileUrl, (response) => {

            if(response.statusCode !== 200) {
                return reject(new Error(`Request failed with status ${response.statusCode}: ${response.statusMessage}`));
            }

            const chunks = [];
            response.on('data', (chunk) => chunks.push(chunk)); // read all chunks
            response.on('end', () => resolve(Buffer.concat(chunks))); // concatenate the chunks
            response.on('error', reject);

        }).on('error', reject);

        // destroy the request after 5 minutes
        request.setTimeout(300000, () => {
            request.destroy(new Error('Request timed out'));
        });
    });

}



