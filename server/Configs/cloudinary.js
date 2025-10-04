// server/Configs/cloudinary.js

import { v2 as cloudinary } from 'cloudinary'; 
import { CloudinaryStorage } from 'multer-storage-cloudinary';

// Configure Cloudinary using environment variables
// This makes your unique keys and cloud name available to the SDK
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Create the storage engine instance for Multer
const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'municipal-complaints', // Files will be saved in this folder on Cloudinary
        allowed_formats: ['jpeg', 'png', 'jpg'], // Restrict file types
        transformation: [{ width: 500, height: 500, crop: 'limit' }] // Resize images for efficiency
    }
});

// Export the storage object for use in the complaint route
export default storage;