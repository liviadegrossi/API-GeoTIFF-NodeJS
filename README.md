# FastFlood GeoTIFF Processing

![Node.js](https://img.shields.io/badge/node.js-339933?style=for-the-badge&logo=Node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?logo=express&logoColor=fff&style=flat)
![Python](https://img.shields.io/badge/python-3670A0?style=for-the-badge&logo=python&logoColor=ffdd54)

A Node.js REST API that downloads flood simulation GeoTIFF files, persists them to disk, and converts flood depth values (float) to categorised RGB rasters via Rasterio (Python)

## Project Structure

```
├── app.js # Express server and route definitions
├── fastflood_api.js # Download the geoTIFF file from the FastFlood server
├── files_IO.js # Persist the geoTIFF file to the disk
├── constants.js # Shared constants
├── convert_geotiff.py # Python script (using Rasterio) to convert flood depth values to RGB raster
├── geotiff/ # Directory where GeoTIFF files are stored
```

## API Reference

### `POST /geotiff`
Receives a URL to the geoTIFF file, downloads it, stores it locally, and converts the flood depth file to an RGB raster.

## Module Responsibilities

### `app.js`
- Parsing and validating incoming requests
- Orchestrating calls to `fastflood_api.js` and `files_IO.js`
- Invoking the conversion script
- Sending appropriate HTTP responses

