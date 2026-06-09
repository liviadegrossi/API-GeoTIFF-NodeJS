import express from 'express';
import cors from 'cors';
import { exec } from 'child_process';
import {retrieveGeotiffFile} from './routes/geotiff';
import {FileSystemStorage} from './storage/FilesystemStorage';
import {DatabaseStorage} from './storage/DatabaseStorage';


const storage = process.env.STORAGE === 'database'
    ? new DatabaseStorage()
    : new FileSystemStorage();

const PORT = Number(process.env.PORT) || 3000;
const app = express();

app.use(cors());

app.use(retrieveGeotiffFile(storage));

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});