import express from 'express';
import cors from 'cors';
import { exec } from 'child_process';
import requestGeotiffFile from './fastflood_api';
import writeGeotiffFile from './files_IO';

const PORT = Number(process.env.PORT) || 3000;
const app = express();
app.use(cors());

app.post('/geotiff', async(request, response) => {

    let geotiffBuffer;
    let fileName;
    const categories = [0.0, 0.05, 0.5, 1.0, 10.0];

    // validate the file's url
    const geotiffFileUrl = request.body.url;
    if(typeof geotiffFileUrl !== 'string') 
        return response.status(400).send('Bad request: invalid argument');
    
    try{
        geotiffBuffer = await requestGeotiffFile(geotiffFileUrl);
    } catch(error) {
        return response.status(503).send('Service unavailable');
    }

    try {
        fileName = await writeGeotiffFile(geotiffBuffer);
    } catch(error) {
        return response.status(500).send('Internal Server Error');
    }
    
    // convert the file with flood depth (float) to RGB
    const convertCommand = `python convertGeoTIFF.py ${fileName} ${categories}`;
    exec(convertCommand, (err, stdout, stderr) => {
        if(err || stderr) {
            return response.status(500).send('Internal server error when converting the file');
        }

        if(stdout) {
            return response.status(200).send('GeoTIFF file converted successfully');
        }

        return response.status(500).send('Conversion produced no output');
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});