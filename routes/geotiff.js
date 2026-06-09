import express from 'express';
import { requestGeotiffFile } from '../services/fastflood_api.js';


export function retrieveGeotiffFile(storage){
    // Retrieve the geoTIFF file resulting from the simulation carried out by the FastFlood service

    const router = express.Router();

    router.post('/geotiff', async(request, response) => {

        let geotiffBuffer;
        let fileName;
        const categories = [0.0, 0.05, 0.5, 1.0, 10.0];

        // validate the file's url
        const geotiffFileUrl = request.body.url;
        if(typeof geotiffFileUrl !== 'string') // TO IMPROVE
            return response.status(400).send('Bad request: invalid argument');
        
        try{
            geotiffBuffer = await requestGeotiffFile(geotiffFileUrl);
        } catch(error) {
            return response.status(503).send('Service unavailable');
        }

        try {
            fileName = await storage.saveFile(geotiffBuffer); 
        } catch(error) {
            return response.status(500).send('Internal Server Error');
        }
        
        // convert the file with flood depth (float) to RGB
        // const convertCommand = `python convertGeoTIFF.py ${fileName} ${categories}`;
        // exec(convertCommand, (err, stdout, stderr) => {
        //     if(err || stderr) {
        //         return response.status(500).send('Internal server error when converting the file');
        //     }

        //     if(stdout) {
        //         return response.status(200).send('GeoTIFF file converted successfully');
        //     }

        //     return response.status(500).send('Conversion produced no output');
        // });
    });

    return router;
}