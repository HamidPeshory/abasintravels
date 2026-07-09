import { CloudinaryStorage } from 'multer-storage-cloudinary';
import multer from 'multer';
import { v2 as cloudinary } from 'cloudinary';
import configureCloudinary from '../config/cloudinary.js';

configureCloudinary();

const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: 'abasin_travels',
    allowed_formats: ['jpg', 'jpeg', 'png', 'webp'],
  },
});

const upload = multer({ storage });

export default upload;
