const { s3 } = require("../config/aws");
const bucket = process.env.S3_BUCKET;

// Default placeholder image 
const DEFAULT_IMAGE = "https://iuh.edu.vn/upload/images/newsbox/banner%20web_fb%208_3_2026-01.jpg";

exports.getDefaultImage = () => DEFAULT_IMAGE;

// Extract S3 key from URL
exports.getS3KeyFromUrl = (imageUrl) => {
    if (!imageUrl || imageUrl.startsWith('data:')) return null;
    
    try {
        // Parse S3 URL to get key
        const url = new URL(imageUrl);
        const key = url.pathname.substring(1); // Remove leading slash
        return key;
    } catch (error) {
        return null;
    }
};

// Delete image from S3
exports.deleteImageFromS3 = async (imageUrl) => {
    const key = exports.getS3KeyFromUrl(imageUrl);
    
    if (!key) return;
    
    try {
        await s3.deleteObject({
            Bucket: bucket,
            Key: key
        }).promise();
        console.log(`Deleted image from S3: ${key}`);
    } catch (error) {
        console.error(`Failed to delete image from S3: ${key}`, error);
    }
};

// Upload image to S3
exports.uploadImageToS3 = async (file) => {
    const params = {
        Bucket: bucket,
        Key: `products/${Date.now()}_${file.originalname}`,
        Body: file.buffer,
        ContentType: file.mimetype
    };
    
    const result = await s3.upload(params).promise();
    return result.Location;
};

module.exports = exports;
